export default function ReturnPolicyPage() {
  return (
    <div className="container mx-auto px-4 max-w-3xl py-10">
      <h1 className="font-serif text-4xl font-bold text-primary-dark mb-3">Return &amp; Refund Policy</h1>
      <div className="gold-divider w-32 mb-8" />
      <p className="text-sm text-charcoal/50 mb-8">Last updated: January 15, 2025</p>

      <div className="prose prose-sm max-w-none text-charcoal/80 space-y-6">
        <section>
          <h2 className="font-serif text-xl font-semibold text-primary-dark mb-2">7-Day Return Policy</h2>
          <p>We want you to love your purchase. If you are not completely satisfied, we accept returns within <strong>7 days</strong> from the date of delivery. Items must be unused, in their original packaging, and in the same condition as received.</p>
        </section>

        <section>
          <h2 className="font-serif text-xl font-semibold text-primary-dark mb-2">Non-Returnable Items</h2>
          <ul className="list-disc pl-5 space-y-1">
            <li>Personalized or custom-made items</li>
            <li>Items marked as final sale</li>
            <li>Gift cards</li>
            <li>Items that have been used, washed, or altered</li>
          </ul>
        </section>

        <section>
          <h2 className="font-serif text-xl font-semibold text-primary-dark mb-2">How to Initiate a Return</h2>
          <ol className="list-decimal pl-5 space-y-1">
            <li>Email us at support@dustinvelora.com within 7 days of delivery with your order number and reason for return.</li>
            <li>We will send you a Return Authorization (RA) number and return shipping address.</li>
            <li>Pack the items securely in their original packaging with the RA number clearly marked on the outside.</li>
            <li>Ship the package to the return address provided with your Return Authorization (RA) number.</li>
          </ol>
        </section>

        <section>
          <h2 className="font-serif text-xl font-semibold text-primary-dark mb-2">Refund Process</h2>
          <p>Once we receive and inspect your returned item, we will send you an email notification. If approved, your refund will be processed to your original payment method within 5-7 business days. Shipping charges are non-refundable.</p>
        </section>

        <section>
          <h2 className="font-serif text-xl font-semibold text-primary-dark mb-2">Return Shipping</h2>
          <p>Customers are responsible for return shipping costs unless the item was damaged, defective, or incorrectly shipped. We recommend using a trackable shipping service for your return.</p>
        </section>

        <section>
          <h2 className="font-serif text-xl font-semibold text-primary-dark mb-2">Exchanges</h2>
          <p>We only replace items if they are defective or damaged. If you need to exchange a defective or damaged item, please email support@dustinvelora.com within 7 days of delivery.</p>
        </section>

        <section>
          <h2 className="font-serif text-xl font-semibold text-primary-dark mb-2">Damaged or Defective Items</h2>
          <p>If you receive a damaged or defective item, please contact us within 48 hours of delivery with photos of the damage. We will arrange a free replacement or full refund.</p>
        </section>

        <section>
          <h2 className="font-serif text-xl font-semibold text-primary-dark mb-2">Contact Information</h2>
          <p>Dustin Velora LLC<br />333 W San Carlos St, Suite 339<br />San Jose, CA 95110<br />Phone: (646) 535-8603<br />Email: support@dustinvelora.com</p>
        </section>
      </div>
    </div>
  );
}
