import React from 'react';
import {
  PAYMENT_BRANDS,
  PAYMENT_BRAND_BY_ID,
  type PaymentBrandId,
} from './paymentBrands';

interface IconProps {
  className?: string;
  decorative?: boolean;
}

interface PaymentLogoProps extends IconProps {
  brand: PaymentBrandId;
}

interface PaymentMarkProps extends IconProps {
  brand: PaymentBrandId;
}

export const PaymentLogo: React.FC<PaymentLogoProps> = ({
  brand,
  className = '',
  decorative = false,
}) => {
  const paymentBrand = PAYMENT_BRAND_BY_ID[brand];

  return (
    <img
      src={paymentBrand.src}
      alt={decorative ? '' : paymentBrand.label}
      aria-hidden={decorative || undefined}
      className={`block object-contain ${className}`}
    />
  );
};

export const PaymentMark: React.FC<PaymentMarkProps> = ({
  brand,
  className = '',
  decorative = false,
}) => {
  const paymentBrand = PAYMENT_BRAND_BY_ID[brand];

  return (
    <span
      className={`inline-flex h-7 w-[42px] shrink-0 items-center justify-center rounded-md border border-charcoal/10 bg-[#FFFDF9] px-1.5 ${className}`}
      role={decorative ? undefined : 'img'}
      aria-label={decorative ? undefined : paymentBrand.label}
      aria-hidden={decorative || undefined}
    >
      <PaymentLogo brand={brand} decorative className="max-h-4 w-full" />
    </span>
  );
};

export const VisaIcon: React.FC<IconProps> = (props) => (
  <PaymentLogo brand="visa" {...props} />
);

export const MastercardIcon: React.FC<IconProps> = (props) => (
  <PaymentLogo brand="mastercard" {...props} />
);

export const AmexIcon: React.FC<IconProps> = (props) => (
  <PaymentLogo brand="amex" {...props} />
);

export const PaypalIcon: React.FC<IconProps> = (props) => (
  <PaymentLogo brand="paypal" {...props} />
);

export const ApplePayIcon: React.FC<IconProps> = (props) => (
  <PaymentLogo brand="apple-pay" {...props} />
);

export const GooglePayIcon: React.FC<IconProps> = (props) => (
  <PaymentLogo brand="google-pay" {...props} />
);

export const ShopPayIcon: React.FC<IconProps> = (props) => (
  <PaymentLogo brand="shop-pay" {...props} />
);

export const PaymentIcons: React.FC<IconProps> = ({ className = '' }) => (
  <div
    className={`flex flex-wrap items-center justify-center gap-2 md:justify-start ${className}`}
    aria-label="Accepted payment methods"
  >
    {PAYMENT_BRANDS.map((brand) => (
      <PaymentMark key={brand.id} brand={brand.id} />
    ))}
  </div>
);
