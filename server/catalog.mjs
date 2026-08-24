const DELIVERY_ESTIMATES = {
  standard: {
    minimum: { unit: 'business_day', value: 5 },
    maximum: { unit: 'business_day', value: 8 },
  },
  express: {
    minimum: { unit: 'business_day', value: 2 },
    maximum: { unit: 'business_day', value: 3 },
  },
  overnight: {
    minimum: { unit: 'business_day', value: 1 },
    maximum: { unit: 'business_day', value: 1 },
  },
};

function shippingOption(amount, displayName, deliveryEstimate) {
  return {
    shipping_rate_data: {
      type: 'fixed_amount',
      fixed_amount: { amount, currency: 'usd' },
      display_name: displayName,
      delivery_estimate: deliveryEstimate,
    },
  };
}

export function buildValidatedLineItems(catalog, cartItems) {
  if (!Array.isArray(cartItems) || cartItems.length === 0) {
    throw new Error('Your cart is empty.');
  }

  return cartItems.map((item) => {
    const product = catalog.get(item?.productId);
    const quantity = Number(item?.quantity);

    if (!product || !Number.isInteger(quantity) || quantity < 1 || quantity > 99 || product.stock < quantity) {
      throw new Error('One or more items are unavailable.');
    }

    const unitAmount = Math.round(Number(product.price) * 100);
    if (!Number.isSafeInteger(unitAmount) || unitAmount < 1) {
      throw new Error('One or more items are unavailable.');
    }

    return {
      price_data: {
        currency: 'usd',
        product_data: { name: product.title },
        unit_amount: unitAmount,
      },
      quantity,
    };
  });
}

export function shippingOptionsForSubtotal(subtotal) {
  const standard = subtotal >= 75
    ? shippingOption(0, 'Free Standard Shipping', DELIVERY_ESTIMATES.standard)
    : shippingOption(599, 'Standard Shipping', DELIVERY_ESTIMATES.standard);

  return [
    standard,
    shippingOption(1299, 'Express Shipping', DELIVERY_ESTIMATES.express),
    shippingOption(2499, 'Overnight Shipping', DELIVERY_ESTIMATES.overnight),
  ];
}
