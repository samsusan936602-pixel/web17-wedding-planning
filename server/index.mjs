import express from 'express';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import Stripe from 'stripe';
import { buildEmbeddedCheckoutSession } from './checkout-session.mjs';
import { buildOrderNotification } from './order-notification.mjs';

const moduleDirectory = path.dirname(fileURLToPath(import.meta.url));
const rootDirectory = path.resolve(moduleDirectory, '..');

function required(name) {
  const value = process.env[name];
  if (!value) throw new Error(`Missing required environment variable: ${name}`);
  return value;
}

function loadCatalog(filePath) {
  const products = JSON.parse(fs.readFileSync(filePath, 'utf8'));
  return new Map(products.map((product) => [product.id, product]));
}

function createFulfillmentStore(filePath) {
  fs.mkdirSync(path.dirname(filePath), { recursive: true });
  const processed = new Set(
    fs.existsSync(filePath) ? JSON.parse(fs.readFileSync(filePath, 'utf8')) : [],
  );

  return {
    has: (sessionId) => processed.has(sessionId),
    save(sessionId) {
      processed.add(sessionId);
      const temporaryFile = `${filePath}.tmp`;
      fs.writeFileSync(temporaryFile, JSON.stringify([...processed], null, 2), 'utf8');
      fs.renameSync(temporaryFile, filePath);
    },
  };
}

async function sendBrevoEmail({ apiKey, senderEmail, recipient, subject, htmlContent }) {
  const response = await fetch('https://api.brevo.com/v3/smtp/email', {
    method: 'POST',
    headers: {
      'api-key': apiKey,
      'content-type': 'application/json',
    },
    body: JSON.stringify({
      sender: { email: senderEmail, name: 'Dustin Velora' },
      to: [{ email: recipient }],
      subject,
      htmlContent,
    }),
  });

  if (!response.ok) {
    throw new Error(`Brevo notification failed with status ${response.status}`);
  }
}

function createApp() {
  const siteUrl = required('PUBLIC_SITE_URL').replace(/\/$/, '');
  const stripe = new Stripe(required('STRIPE_SECRET_KEY'), {
    apiVersion: '2026-02-25.clover',
  });
  const webhookSecret = required('STRIPE_WEBHOOK_SECRET');
  const brevoApiKey = required('BREVO_API_KEY');
  const senderEmail = required('SUPPORT_EMAIL');
  const orderNotificationEmail = required('ORDER_NOTIFICATION_EMAIL');
  const catalog = loadCatalog(process.env.PRODUCTS_PATH || path.join(rootDirectory, 'data', 'products.json'));
  const fulfillmentStore = createFulfillmentStore(
    process.env.FULFILLMENT_STORE_PATH || path.join(rootDirectory, 'runtime', 'fulfilled-sessions.json'),
  );
  const acceptedOrigins = new Set([siteUrl, siteUrl.replace('://dustinvelora.com', '://www.dustinvelora.com')]);
  const app = express();
  const inFlightFulfillments = new Map();

  app.disable('x-powered-by');

  async function fulfillCheckout(sessionId) {
    if (fulfillmentStore.has(sessionId)) return;
    if (inFlightFulfillments.has(sessionId)) return inFlightFulfillments.get(sessionId);

    const task = (async () => {
      const session = await stripe.checkout.sessions.retrieve(sessionId);
      if (!['paid', 'no_payment_required'].includes(session.payment_status)) return;

      const lineItems = (await stripe.checkout.sessions.listLineItems(sessionId, { limit: 100 })).data;
      const message = buildOrderNotification(session, lineItems);
      await sendBrevoEmail({
        apiKey: brevoApiKey,
        senderEmail,
        recipient: orderNotificationEmail,
        subject: message.subject,
        htmlContent: message.html,
      });
      fulfillmentStore.save(sessionId);
    })();

    inFlightFulfillments.set(sessionId, task);
    try {
      await task;
    } finally {
      inFlightFulfillments.delete(sessionId);
    }
  }

  app.post('/webhook', express.raw({ type: 'application/json' }), async (request, response) => {
    const signature = request.get('stripe-signature');
    let event;
    try {
      event = stripe.webhooks.constructEvent(request.body, signature, webhookSecret);
    } catch {
      return response.status(400).json({ error: 'Invalid webhook signature.' });
    }

    try {
      if (event.type === 'checkout.session.completed' || event.type === 'checkout.session.async_payment_succeeded') {
        await fulfillCheckout(event.data.object.id);
      }
      return response.status(200).json({ received: true });
    } catch (error) {
      console.error('Stripe fulfillment failed', { eventType: event.type, message: error.message });
      return response.status(500).json({ error: 'Webhook processing failed.' });
    }
  });

  app.use(express.json({ limit: '64kb' }));
  app.use((request, response, next) => {
    response.set('Cache-Control', 'no-store');
    next();
  });

  function requireStoreOrigin(request, response, next) {
    const origin = request.get('origin');
    if (origin && !acceptedOrigins.has(origin)) {
      return response.status(403).json({ error: 'Invalid request origin.' });
    }
    return next();
  }

  app.get('/health', (_request, response) => response.json({ status: 'ok' }));

  app.post('/checkout/session', requireStoreOrigin, async (request, response) => {
    try {
      const session = await stripe.checkout.sessions.create(buildEmbeddedCheckoutSession({
        catalog,
        cartItems: request.body?.items,
        siteUrl,
      }));
      if (!session.client_secret) throw new Error('Stripe did not return a checkout client secret.');
      return response.status(201).json({ clientSecret: session.client_secret });
    } catch (error) {
      const message = error?.message === 'Your cart is empty.' || error?.message === 'One or more items are unavailable.'
        ? error.message
        : 'Unable to start secure checkout. Please try again.';
      console.error('Stripe session creation failed', { message: error?.message });
      return response.status(400).json({ error: message });
    }
  });

  app.get('/checkout/session/:sessionId', requireStoreOrigin, async (request, response) => {
    try {
      const session = await stripe.checkout.sessions.retrieve(request.params.sessionId);
      return response.json({
        id: session.id,
        status: session.status,
        paymentStatus: session.payment_status,
      });
    } catch {
      return response.status(404).json({ error: 'Checkout session not found.' });
    }
  });

  return app;
}

const app = createApp();
const port = Number(process.env.PORT || 4242);
app.listen(port, '127.0.0.1', () => console.log(`Dustin Velora payments API listening on ${port}`));
