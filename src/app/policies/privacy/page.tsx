export default function PrivacyPolicyPage() {
  return (
    <div className="container mx-auto px-4 max-w-3xl py-10">
      <h1 className="font-serif text-4xl font-bold text-primary-dark mb-3">Privacy Policy</h1>
      <div className="gold-divider w-32 mb-8" />
      <p className="text-sm text-charcoal/50 mb-8">Last updated: January 15, 2025</p>

      <div className="prose prose-sm max-w-none text-charcoal/80 space-y-6">
        <section>
          <h2 className="font-serif text-xl font-semibold text-primary-dark mb-2">Introduction</h2>
          <p>Dustin Velora LLC ("we," "us," or "our") is committed to protecting your privacy. This Privacy Policy explains how we collect, use, and disclose your personal information in accordance with the California Consumer Privacy Act (CCPA) and other applicable U.S. privacy laws.</p>
        </section>

        <section>
          <h2 className="font-serif text-xl font-semibold text-primary-dark mb-2">Information We Collect</h2>
          <p>We collect the following types of personal information:</p>
          <ul className="list-disc pl-5 space-y-1">
            <li><strong>Personal Identification:</strong> Name, email address, phone number, shipping address</li>
            <li><strong>Payment Information:</strong> Credit card number, billing address (processed securely through our payment processors)</li>
            <li><strong>Order Information:</strong> Purchase history, product preferences</li>
            <li><strong>Technical Data:</strong> IP address, browser type, device information, usage data via cookies</li>
            <li><strong>Communications:</strong> Emails, messages, and other communications you send us</li>
          </ul>
        </section>

        <section>
          <h2 className="font-serif text-xl font-semibold text-primary-dark mb-2">How We Use Your Information</h2>
          <ul className="list-disc pl-5 space-y-1">
            <li>Process and fulfill your orders</li>
            <li>Communicate with you about your orders and inquiries</li>
            <li>Send marketing communications (with your consent)</li>
            <li>Improve our website, products, and services</li>
            <li>Prevent fraud and ensure transaction security</li>
            <li>Comply with legal obligations</li>
          </ul>
        </section>

        <section>
          <h2 className="font-serif text-xl font-semibold text-primary-dark mb-2">Cookie Policy</h2>
          <p>We use cookies and similar tracking technologies to enhance your browsing experience. You can control cookies through your browser settings. Types of cookies we use:</p>
          <ul className="list-disc pl-5 space-y-1">
            <li><strong>Essential Cookies:</strong> Required for the website to function properly</li>
            <li><strong>Analytics Cookies:</strong> Help us understand how visitors use our site</li>
            <li><strong>Marketing Cookies:</strong> Used to deliver relevant advertisements</li>
          </ul>
        </section>

        <section>
          <h2 className="font-serif text-xl font-semibold text-primary-dark mb-2">Your Privacy Rights</h2>
          <p>As a California resident, you have the following rights:</p>
          <ul className="list-disc pl-5 space-y-1">
            <li><strong>Right to Know:</strong> What personal information we collect and how it's used</li>
            <li><strong>Right to Delete:</strong> Request deletion of your personal information</li>
            <li><strong>Right to Opt-Out:</strong> Opt-out of the sale or sharing of your personal information</li>
            <li><strong>Right to Non-Discrimination:</strong> We will not discriminate against you for exercising your rights</li>
          </ul>
          <p>To exercise these rights, contact us at support@dustinvelora.com.</p>
        </section>

        <section>
          <h2 className="font-serif text-xl font-semibold text-primary-dark mb-2">Information Sharing</h2>
          <p>We do not sell your personal information. We may share your information with:</p>
          <ul className="list-disc pl-5 space-y-1">
            <li>Payment processors (Stripe, PayPal, etc.)</li>
            <li>Shipping carriers (USPS, UPS, FedEx)</li>
            <li>Service providers who assist our operations</li>
            <li>Legal authorities when required by law</li>
          </ul>
        </section>

        <section>
          <h2 className="font-serif text-xl font-semibold text-primary-dark mb-2">Data Security</h2>
          <p>We implement industry-standard security measures to protect your personal information, including SSL encryption, secure payment processing, and regular security audits. However, no method of transmission over the internet is 100% secure.</p>
        </section>

        <section>
          <h2 className="font-serif text-xl font-semibold text-primary-dark mb-2">Children's Privacy</h2>
          <p>Our website is not intended for individuals under the age of 13. We do not knowingly collect personal information from children under 13. If you believe we have collected information from a child, please contact us immediately.</p>
        </section>

        <section>
          <h2 className="font-serif text-xl font-semibold text-primary-dark mb-2">Contact Information</h2>
          <p>Dustin Velora LLC<br />333 W San Carlos St, Suite 339<br />San Jose, CA 95110<br />Phone: (646) 535-8603<br />Email: support@dustinvelora.com</p>
        </section>
      </div>
    </div>
  );
}
