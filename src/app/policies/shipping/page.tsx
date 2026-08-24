export default function ShippingPolicyPage() {
  return (
    <div className="container mx-auto px-4 max-w-3xl py-10">
      <h1 className="font-serif text-4xl font-bold text-primary-dark mb-3">Shipping Policy</h1>
      <div className="gold-divider w-32 mb-8" />
      <p className="text-sm text-charcoal/50 mb-8">Last updated: January 15, 2025</p>

      <div className="prose prose-sm max-w-none text-charcoal/80 space-y-6">
        <section>
          <h2 className="font-serif text-xl font-semibold text-primary-dark mb-2">Processing Time</h2>
          <p>All orders are processed within 1-2 business days (excluding weekends and holidays) after receiving your order confirmation email. Orders are not shipped or delivered on weekends or holidays.</p>
        </section>

        <section>
          <h2 className="font-serif text-xl font-semibold text-primary-dark mb-2">Shipping Rates</h2>
          <ul className="list-disc pl-5 space-y-1">
            <li>Standard Shipping (3-5 business days): $5.99</li>
            <li>Express Shipping (2-3 business days): $12.99</li>
            <li>Overnight Shipping (1 business day): $24.99</li>
            <li>Free Standard Shipping on orders over $75</li>
          </ul>
        </section>

        <section>
          <h2 className="font-serif text-xl font-semibold text-primary-dark mb-2">Shipping Destinations</h2>
          <p>We currently ship to all 50 United States, including Alaska and Hawaii. International shipping is not available at this time.</p>
        </section>

        <section>
          <h2 className="font-serif text-xl font-semibold text-primary-dark mb-2">Order Tracking</h2>
          <p>Once your order has been shipped, you will receive a confirmation email with a tracking number. You can track your package using the carrier's website. Please allow 24-48 hours for tracking information to update.</p>
        </section>

        <section>
          <h2 className="font-serif text-xl font-semibold text-primary-dark mb-2">Shipping Delays</h2>
          <p>Dustin Velora LLC is not responsible for shipping delays caused by carrier issues, weather conditions, or other circumstances beyond our control. If your package is significantly delayed, please contact us at support@dustinvelora.com.</p>
        </section>

        <section>
          <h2 className="font-serif text-xl font-semibold text-primary-dark mb-2">Damaged or Lost Packages</h2>
          <p>If your package arrives damaged or is lost in transit, please contact us within 48 hours of the expected delivery date. We will work with the carrier to file a claim and arrange for a replacement or refund.</p>
        </section>

        <section>
          <h2 className="font-serif text-xl font-semibold text-primary-dark mb-2">Incorrect Address</h2>
          <p>Please ensure your shipping address is correct before placing your order. We are not responsible for packages delivered to an incorrect address provided by the customer. If you need to update your address, please contact us immediately at support@dustinvelora.com.</p>
        </section>

        <section>
          <h2 className="font-serif text-xl font-semibold text-primary-dark mb-2">Contact Information</h2>
          <p>Dustin Velora LLC<br />333 W San Carlos St, Suite 339<br />San Jose, CA 95110<br />Phone: (646) 535-8603<br />Email: support@dustinvelora.com</p>
        </section>
      </div>
    </div>
  );
}
