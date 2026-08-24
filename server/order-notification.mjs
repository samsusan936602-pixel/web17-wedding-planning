function escapeHtml(value) {
  return String(value ?? '').replace(/[&<>'"]/g, (character) => ({
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    "'": '&#39;',
    '"': '&quot;',
  })[character]);
}

function formatUsd(amount) {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
  }).format((amount ?? 0) / 100);
}

export function buildOrderNotification(session, lineItems) {
  const shipping = session.shipping_details;
  const address = shipping?.address;
  const addressLines = [
    address?.line1,
    address?.line2,
    [address?.city, address?.state, address?.postal_code].filter(Boolean).join(', '),
    address?.country,
  ].filter(Boolean).map(escapeHtml).join('<br>');
  const itemsHtml = lineItems.map((item) => (
    `<li>${escapeHtml(item.description)} × ${escapeHtml(item.quantity)} — ${formatUsd(item.amount_total)}</li>`
  )).join('');

  return {
    subject: `New paid order ${session.id}`,
    html: [
      '<h2>New paid Dustin Velora order</h2>',
      `<p><strong>Stripe session:</strong> ${escapeHtml(session.id)}<br>`,
      `<strong>Total:</strong> ${formatUsd(session.amount_total)}<br>`,
      `<strong>Customer:</strong> ${escapeHtml(session.customer_details?.name)} (${escapeHtml(session.customer_details?.email)})</p>`,
      `<p><strong>Ship to:</strong><br>${escapeHtml(shipping?.name)}<br>${addressLines}</p>`,
      `<p><strong>Items:</strong></p><ul>${itemsHtml}</ul>`,
    ].join(''),
  };
}
