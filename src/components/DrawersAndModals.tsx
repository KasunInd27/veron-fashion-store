'use client';

import { useEffect, useState } from 'react';
import {
  CurrencyCode,
  formatPrice,
  ProductItem,
  PRODUCTS,
  SocialLook,
  SUPPORT_ARTICLES,
} from '../data/veronData';
import { ResilientImage } from './ResilientImage';

export interface BagItem {
  key: string;
  productId: string;
  color: string;
  size: string;
  quantity: number;
}

export interface OrderRecord {
  id: string;
  date: string;
  status: string;
  totalUsd: number;
  itemsSummary: string;
}

interface BagDrawerProps {
  open: boolean;
  items: BagItem[];
  currency: CurrencyCode;
  onClose: () => void;
  onUpdateQty: (key: string, delta: number) => void;
  onRemoveItem: (key: string) => void;
  onPlaceOrder: (order: OrderRecord) => void;
}

export function BagDrawer({
  open,
  items,
  currency,
  onClose,
  onUpdateQty,
  onRemoveItem,
  onPlaceOrder,
}: BagDrawerProps) {
  const [step, setStep] = useState<'bag' | 'checkout' | 'confirmed'>('bag');
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [address, setAddress] = useState('');
  const [city, setCity] = useState('');
  const [postalCode, setPostalCode] = useState('');
  const [lastOrder, setLastOrder] = useState<OrderRecord | null>(null);

  useEffect(() => {
    if (!open) {
      const timer = window.setTimeout(() => {
        if (step === 'confirmed') setStep('bag');
      }, 250);
      return () => window.clearTimeout(timer);
    }
  }, [open, step]);

  if (!open) return null;

  const resolvedItems = items
    .map((bagItem) => {
      const product = PRODUCTS.find((p) => p.id === bagItem.productId);
      return product ? { ...bagItem, product } : null;
    })
    .filter((entry): entry is BagItem & { product: ProductItem } => entry !== null);

  const subtotalUsd = resolvedItems.reduce(
    (sum, item) => sum + item.product.priceUsd * item.quantity,
    0
  );
  const freeShippingThresholdUsd = 400;
  const shippingUsd = subtotalUsd >= freeShippingThresholdUsd || subtotalUsd === 0 ? 0 : 25;
  const totalUsd = subtotalUsd + shippingUsd;

  const handleCheckoutSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // False positive: this runs only in the submit event handler, never during render.
    // eslint-disable-next-line react-hooks/purity
    const orderNumber = `VRN-${Math.floor(4000 + Math.random() * 5000)}`;
    const summary = resolvedItems
      .map((i) => `${i.quantity}× ${i.product.name} (${i.size})`)
      .join(', ');
    const newOrder: OrderRecord = {
      id: orderNumber,
      date: 'Nov 28, 2026',
      status: 'Confirmed — Preparing Atelier Dispatch',
      totalUsd,
      itemsSummary: summary,
    };
    setLastOrder(newOrder);
    onPlaceOrder(newOrder);
    setStep('confirmed');
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-deep-charcoal/45 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-label="Shopping Bag"
    >
      <div className="fixed inset-0" onClick={onClose} />
      <aside className="relative z-10 w-full max-w-md bg-light-surface h-full flex flex-col border-l border-light-outline-variant/50 shadow-2xl">
        {/* Drawer Header */}
        <div className="px-gutter-lg py-gutter-lg border-b border-light-outline-variant/40 flex items-center justify-between bg-light-surface-container-lowest">
          <div>
            <span className="font-mono text-mono-sm uppercase tracking-widest text-light-primary">
              {step === 'bag' && 'Atelier Bag'}
              {step === 'checkout' && 'Express Checkout'}
              {step === 'confirmed' && 'Order Confirmed'}
            </span>
            <h2 className="font-headline text-headline-md text-light-on-surface">
              {step === 'bag' &&
                `Your Selection (${resolvedItems.reduce((s, i) => s + i.quantity, 0)})`}
              {step === 'checkout' && 'Delivery Details'}
              {step === 'confirmed' && 'Dispatch Scheduled'}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close shopping bag"
            className="w-10 h-10 rounded-full flex items-center justify-center text-light-on-surface hover:bg-light-surface-container-highest transition-colors"
          >
            <span className="material-symbols-outlined text-[20px]">close</span>
          </button>
        </div>

        {/* Drawer Body */}
        <div className="flex-1 overflow-y-auto px-gutter-lg py-gutter-lg">
          {step === 'confirmed' && lastOrder ? (
            <div className="flex flex-col gap-gutter-lg py-gutter-lg">
              <div className="p-gutter-lg bg-light-surface-container-lowest border border-light-outline-variant/50 rounded-sm flex flex-col gap-gutter-sm">
                <span className="font-mono text-mono-sm uppercase tracking-widest text-light-primary">
                  Order #{lastOrder.id}
                </span>
                <h3 className="font-headline text-headline-md text-light-on-surface">
                  Thank you, {fullName || 'Client'}.
                </h3>
                <p className="font-body text-body-md text-light-on-surface-variant">
                  {lastOrder.status}. A confirmation dossier has been prepared for{' '}
                  <span className="text-light-on-surface font-medium">{email}</span>.
                </p>
                <div className="pt-gutter-sm border-t border-light-outline-variant/40 flex flex-col gap-1">
                  <span className="font-mono text-mono-sm text-light-on-surface-variant">
                    ITEMS: {lastOrder.itemsSummary}
                  </span>
                  <span className="font-mono text-mono-md text-light-on-surface tabular-nums">
                    TOTAL CHARGED: {formatPrice(lastOrder.totalUsd, currency)}
                  </span>
                </div>
              </div>
              <button
                type="button"
                onClick={() => {
                  setStep('bag');
                  onClose();
                }}
                className="w-full py-3.5 bg-light-primary text-light-on-primary rounded-xs font-label text-label-lg uppercase tracking-widest hover:bg-light-primary-container transition-colors"
              >
                Continue Exploring
              </button>
            </div>
          ) : step === 'checkout' ? (
            <form id="veron-checkout-form" onSubmit={handleCheckoutSubmit} className="flex flex-col gap-gutter-md">
              <div className="p-gutter-md bg-light-surface-container-lowest border border-light-outline-variant/40 rounded-sm flex items-center justify-between">
                <span className="font-body text-body-md text-light-on-surface-variant">
                  Order Total ({resolvedItems.reduce((s, i) => s + i.quantity, 0)} items)
                </span>
                <span className="font-mono text-mono-md tabular-nums text-light-on-surface">
                  {formatPrice(totalUsd, currency)}
                </span>
              </div>

              <div>
                <label className="block font-label text-label-sm uppercase tracking-widest text-light-on-surface-variant mb-1">
                  Full Name
                </label>
                <input
                  type="text"
                  required
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder="Camille Laurent"
                  className="w-full px-3 py-2.5 bg-light-surface-container-lowest border border-light-outline-variant rounded-xs font-body text-body-md text-light-on-surface focus:border-light-primary focus:outline-none"
                />
              </div>

              <div>
                <label className="block font-label text-label-sm uppercase tracking-widest text-light-on-surface-variant mb-1">
                  Email Address
                </label>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="camille@atelier.example"
                  className="w-full px-3 py-2.5 bg-light-surface-container-lowest border border-light-outline-variant rounded-xs font-body text-body-md text-light-on-surface focus:border-light-primary focus:outline-none"
                />
              </div>

              <div>
                <label className="block font-label text-label-sm uppercase tracking-widest text-light-on-surface-variant mb-1">
                  Street Address
                </label>
                <input
                  type="text"
                  required
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  placeholder="18 Rue des Francs-Bourgeois"
                  className="w-full px-3 py-2.5 bg-light-surface-container-lowest border border-light-outline-variant rounded-xs font-body text-body-md text-light-on-surface focus:border-light-primary focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-2 gap-gutter-sm">
                <div>
                  <label className="block font-label text-label-sm uppercase tracking-widest text-light-on-surface-variant mb-1">
                    City
                  </label>
                  <input
                    type="text"
                    required
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    placeholder="Paris"
                    className="w-full px-3 py-2.5 bg-light-surface-container-lowest border border-light-outline-variant rounded-xs font-body text-body-md text-light-on-surface focus:border-light-primary focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block font-label text-label-sm uppercase tracking-widest text-light-on-surface-variant mb-1">
                    Postal Code
                  </label>
                  <input
                    type="text"
                    required
                    value={postalCode}
                    onChange={(e) => setPostalCode(e.target.value)}
                    placeholder="75003"
                    className="w-full px-3 py-2.5 bg-light-surface-container-lowest border border-light-outline-variant rounded-xs font-body text-body-md text-light-on-surface focus:border-light-primary focus:outline-none"
                  />
                </div>
              </div>

              <div className="p-gutter-md bg-light-surface-container-high rounded-sm">
                <span className="font-mono text-mono-sm uppercase tracking-widest text-light-primary">
                  Atelier Fulfillment
                </span>
                <p className="font-body text-body-md text-light-on-surface-variant mt-1">
                  Complimentary Express Courier &amp; 21-day size exchange pickup included.
                </p>
              </div>
            </form>
          ) : resolvedItems.length === 0 ? (
            <div className="py-section text-center flex flex-col items-center gap-gutter-md">
              <span className="material-symbols-outlined text-[36px] text-light-outline">
                shopping_bag
              </span>
              <p className="font-headline text-headline-md text-light-on-surface">
                Your bag is currently empty.
              </p>
              <p className="font-body text-body-md text-light-on-surface-variant max-w-xs">
                Explore Edition 04 ready-to-wear silhouettes and architectural outerwear.
              </p>
              <button
                type="button"
                onClick={onClose}
                className="mt-gutter-sm px-gutter-xl py-3 bg-light-primary text-light-on-primary rounded-xs font-label text-label-lg uppercase tracking-widest hover:bg-light-primary-container transition-colors"
              >
                Browse Collection
              </button>
            </div>
          ) : (
            <div className="flex flex-col gap-gutter-md">
              {/* Express Shipping Progress */}
              <div className="p-gutter-md bg-light-surface-container-lowest border border-light-outline-variant/40 rounded-sm">
                <p className="font-mono text-mono-sm text-light-on-surface-variant">
                  {subtotalUsd >= freeShippingThresholdUsd
                    ? 'Complimentary Express Courier unlocked'
                    : `Add ${formatPrice(freeShippingThresholdUsd - subtotalUsd, currency)} more for complimentary express delivery`}
                </p>
                <div className="mt-2 h-1 bg-light-surface-container-highest overflow-hidden rounded-full">
                  <div
                    style={{
                      width: `${Math.min(100, (subtotalUsd / freeShippingThresholdUsd) * 100)}%`,
                    }}
                    className="h-full bg-light-primary transition-all duration-state-change"
                  />
                </div>
              </div>

              {resolvedItems.map((item) => (
                <div
                  key={item.key}
                  className="flex gap-gutter-md p-gutter-md bg-light-surface-container-lowest border border-light-outline-variant/40 rounded-sm"
                >
                  <div className="w-20 aspect-[3/4] shrink-0 overflow-hidden rounded-xs bg-light-surface-container-low">
                    <ResilientImage
                      src={item.product.image}
                      alt={item.product.name}
                      fallbackLabel={item.product.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="flex-1 flex flex-col justify-between min-w-0">
                    <div className="flex items-start justify-between gap-2">
                      <div className="min-w-0">
                        <h3 className="font-title text-title-md text-light-on-surface truncate">
                          {item.product.name}
                        </h3>
                        <p className="font-body text-body-md text-light-on-surface-variant">
                          {item.color} · Size {item.size}
                        </p>
                      </div>
                      <span className="font-mono text-mono-md tabular-nums text-light-on-surface shrink-0">
                        {formatPrice(item.product.priceUsd * item.quantity, currency)}
                      </span>
                    </div>

                    <div className="flex items-center justify-between pt-2">
                      <div className="inline-flex items-center border border-light-outline-variant/60 rounded-xs">
                        <button
                          type="button"
                          aria-label={`Decrease quantity of ${item.product.name}`}
                          onClick={() => onUpdateQty(item.key, -1)}
                          className="w-7 h-7 flex items-center justify-center text-light-on-surface hover:bg-light-surface-container-high"
                        >
                          −
                        </button>
                        <span className="w-8 text-center font-mono text-mono-sm tabular-nums text-light-on-surface">
                          {item.quantity}
                        </span>
                        <button
                          type="button"
                          aria-label={`Increase quantity of ${item.product.name}`}
                          onClick={() => onUpdateQty(item.key, 1)}
                          className="w-7 h-7 flex items-center justify-center text-light-on-surface hover:bg-light-surface-container-high"
                        >
                          +
                        </button>
                      </div>
                      <button
                        type="button"
                        onClick={() => onRemoveItem(item.key)}
                        className="font-label text-label-sm uppercase tracking-widest text-light-on-surface-variant hover:text-light-error transition-colors"
                      >
                        Remove
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Drawer Footer */}
        {step !== 'confirmed' && resolvedItems.length > 0 && (
          <div className="px-gutter-lg py-gutter-lg border-t border-light-outline-variant/40 bg-light-surface-container-lowest flex flex-col gap-gutter-sm">
            <div className="flex items-center justify-between font-body text-body-md text-light-on-surface-variant">
              <span>Subtotal</span>
              <span className="font-mono tabular-nums text-light-on-surface">
                {formatPrice(subtotalUsd, currency)}
              </span>
            </div>
            <div className="flex items-center justify-between font-body text-body-md text-light-on-surface-variant">
              <span>Express Shipping</span>
              <span className="font-mono tabular-nums text-light-on-surface">
                {shippingUsd === 0 ? 'Complimentary' : formatPrice(shippingUsd, currency)}
              </span>
            </div>
            <div className="flex items-center justify-between pt-gutter-xs border-t border-light-outline-variant/30">
              <span className="font-title text-title-md text-light-on-surface">Total</span>
              <span className="font-mono text-mono-md tabular-nums text-light-on-surface">
                {formatPrice(totalUsd, currency)}
              </span>
            </div>

            {step === 'bag' ? (
              <button
                type="button"
                onClick={() => setStep('checkout')}
                className="mt-gutter-xs w-full py-3.5 bg-light-primary text-light-on-primary rounded-xs font-label text-label-lg uppercase tracking-widest hover:bg-light-primary-container transition-colors"
              >
                Proceed to Checkout
              </button>
            ) : (
              <div className="mt-gutter-xs flex items-center gap-gutter-sm">
                <button
                  type="button"
                  onClick={() => setStep('bag')}
                  className="px-gutter-lg py-3.5 bg-light-surface border border-light-outline-variant rounded-xs font-label text-label-lg uppercase tracking-widest text-light-on-surface hover:bg-light-surface-container-high transition-colors"
                >
                  Back
                </button>
                <button
                  type="submit"
                  form="veron-checkout-form"
                  className="flex-1 py-3.5 bg-light-primary text-light-on-primary rounded-xs font-label text-label-lg uppercase tracking-widest hover:bg-light-primary-container transition-colors"
                >
                  Confirm Order
                </button>
              </div>
            )}
          </div>
        )}
      </aside>
    </div>
  );
}

interface ProductModalProps {
  product: ProductItem | null;
  initialColor: string;
  currency: CurrencyCode;
  isWishlisted: boolean;
  onClose: () => void;
  onAddToBag: (product: ProductItem, color: string, size: string) => void;
  onToggleWishlist: (productId: string) => void;
}

export function ProductModal({
  product,
  initialColor,
  currency,
  isWishlisted,
  onClose,
  onAddToBag,
  onToggleWishlist,
}: ProductModalProps) {
  const [selectedColor, setSelectedColor] = useState(initialColor);
  const [selectedSize, setSelectedSize] = useState('M');
  const [viewMode, setViewMode] = useState<'primary' | 'detail'>('primary');

  useEffect(() => {
    if (product) {
      // Resets the selection whenever a product opens. Kept as-is in M5 to preserve
      // modal behaviour; moving this reset out of the effect is a follow-up refactor.
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setSelectedColor(initialColor || product.swatches[0]?.name || product.defaultColorLabel);
      setSelectedSize(product.sizes.includes('M') ? 'M' : product.sizes[0]);
      setViewMode('primary');
    }
  }, [product, initialColor]);

  if (!product) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-gutter-md sm:p-gutter-lg bg-deep-charcoal/50 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-label={product.name}
    >
      <div className="fixed inset-0" onClick={onClose} />
      <div className="relative z-10 w-full max-w-4xl bg-light-surface border border-light-outline-variant/60 rounded-sm overflow-hidden shadow-2xl grid grid-cols-1 md:grid-cols-12 max-h-[90vh]">
        <button
          type="button"
          onClick={onClose}
          aria-label="Close product details"
          className="absolute top-3 right-3 z-20 w-10 h-10 rounded-full bg-light-surface-container-lowest/90 border border-light-outline-variant/50 flex items-center justify-center text-light-on-surface hover:text-light-primary transition-colors"
        >
          <span className="material-symbols-outlined text-[20px]">close</span>
        </button>

        {/* Left Gallery */}
        <div className="md:col-span-6 bg-light-surface-container-low relative flex flex-col">
          <div className="aspect-[3/4] w-full overflow-hidden">
            <ResilientImage
              src={viewMode === 'primary' ? product.image : product.altImage}
              alt={viewMode === 'primary' ? product.alt : product.altDetail}
              fallbackLabel={product.name}
              className="w-full h-full object-cover"
            />
          </div>
          <div className="absolute bottom-3 left-3 flex items-center gap-2">
            <button
              type="button"
              onClick={() => setViewMode('primary')}
              className={`px-3 py-1 rounded-xs font-mono text-mono-sm uppercase tracking-widest border ${
                viewMode === 'primary'
                  ? 'bg-light-on-surface text-light-surface border-light-on-surface'
                  : 'bg-light-surface-container-lowest/90 text-light-on-surface border-light-outline-variant'
              }`}
            >
              Front
            </button>
            <button
              type="button"
              onClick={() => setViewMode('detail')}
              className={`px-3 py-1 rounded-xs font-mono text-mono-sm uppercase tracking-widest border ${
                viewMode === 'detail'
                  ? 'bg-light-on-surface text-light-surface border-light-on-surface'
                  : 'bg-light-surface-container-lowest/90 text-light-on-surface border-light-outline-variant'
              }`}
            >
              Detail
            </button>
          </div>
        </div>

        {/* Right Purchase Module */}
        <div className="md:col-span-6 p-gutter-lg lg:p-gutter-xl overflow-y-auto flex flex-col justify-between gap-gutter-lg bg-light-surface-container-lowest">
          <div className="flex flex-col gap-gutter-md">
            <div className="flex items-center gap-2">
              <span className="font-mono text-mono-sm uppercase tracking-widest text-light-primary">
                {product.material}
              </span>
              {product.badge && (
                <>
                  <span className="text-light-outline-variant">·</span>
                  <span className="font-mono text-mono-sm uppercase tracking-widest text-light-on-surface-variant">
                    {product.badge}
                  </span>
                </>
              )}
            </div>

            <div className="flex items-start justify-between gap-gutter-md">
              <h2 className="font-headline text-headline-md text-light-on-surface">
                {product.name}
              </h2>
              <span className="font-mono text-title-lg tabular-nums text-light-on-surface shrink-0">
                {formatPrice(product.priceUsd, currency)}
              </span>
            </div>

            <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
              {product.description}
            </p>

            {/* Color Selection */}
            <div className="pt-gutter-xs">
              <span className="block font-label text-label-sm uppercase tracking-widest text-light-on-surface-variant mb-2">
                Color — <span className="text-light-on-surface">{selectedColor}</span>
              </span>
              <div className="flex items-center gap-3">
                {product.swatches.map((swatch) => (
                  <button
                    key={swatch.name}
                    type="button"
                    aria-label={swatch.name}
                    onClick={() => setSelectedColor(swatch.name)}
                    className={`w-6 h-6 rounded-full ${swatch.className} ${
                      selectedColor === swatch.name
                        ? 'ring-2 ring-light-on-surface ring-offset-2'
                        : ''
                    }`}
                  />
                ))}
              </div>
            </div>

            {/* Size Selection */}
            <div className="pt-gutter-xs">
              <span className="block font-label text-label-sm uppercase tracking-widest text-light-on-surface-variant mb-2">
                Size
              </span>
              <div className="flex flex-wrap gap-2">
                {product.sizes.map((size) => (
                  <button
                    key={size}
                    type="button"
                    onClick={() => setSelectedSize(size)}
                    className={`min-w-[44px] h-10 px-3 rounded-xs font-mono text-mono-sm border transition-colors ${
                      selectedSize === size
                        ? 'bg-light-on-surface text-light-surface border-light-on-surface'
                        : 'bg-light-surface border-light-outline-variant text-light-on-surface hover:border-light-primary'
                    }`}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>

            <div className="pt-gutter-sm border-t border-light-outline-variant/40">
              <span className="font-mono text-mono-sm text-light-on-surface-variant">
                {product.provenance}
              </span>
            </div>
          </div>

          <div className="flex items-center gap-gutter-sm pt-gutter-sm">
            <button
              type="button"
              onClick={() => {
                onAddToBag(product, selectedColor, selectedSize);
                onClose();
              }}
              className="flex-1 py-3.5 bg-light-primary text-light-on-primary rounded-xs font-label text-label-lg uppercase tracking-widest hover:bg-light-primary-container transition-colors"
            >
              Add to Bag
            </button>
            <button
              type="button"
              aria-label="Toggle wishlist"
              onClick={() => onToggleWishlist(product.id)}
              className={`w-12 h-12 rounded-xs border flex items-center justify-center transition-colors ${
                isWishlisted
                  ? 'border-light-primary text-light-primary bg-light-surface-container-low'
                  : 'border-light-outline-variant text-light-on-surface hover:border-light-primary'
              }`}
            >
              <span
                className="material-symbols-outlined text-[20px]"
                style={{ fontVariationSettings: isWishlisted ? "'FILL' 1" : "'FILL' 0" }}
              >
                favorite
              </span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

interface SearchModalProps {
  open: boolean;
  currency: CurrencyCode;
  onClose: () => void;
  onSelectProduct: (product: ProductItem) => void;
}

export function SearchModal({
  open,
  currency,
  onClose,
  onSelectProduct,
}: SearchModalProps) {
  const [query, setQuery] = useState('');

  if (!open) return null;

  const q = query.trim().toLowerCase();
  const matches = PRODUCTS.filter(
    (p) =>
      !q ||
      p.name.toLowerCase().includes(q) ||
      p.material.toLowerCase().includes(q) ||
      p.defaultColorLabel.toLowerCase().includes(q) ||
      p.category.some((c) => c.toLowerCase().includes(q))
  );

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center pt-16 sm:pt-24 px-gutter-md bg-deep-charcoal/45 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-label="Search Catalog"
    >
      <div className="fixed inset-0" onClick={onClose} />
      <div className="relative z-10 w-full max-w-2xl bg-light-surface border border-light-outline-variant/60 rounded-sm shadow-2xl overflow-hidden">
        <div className="p-gutter-lg border-b border-light-outline-variant/40 bg-light-surface-container-lowest flex items-center gap-gutter-sm">
          <span className="material-symbols-outlined text-[20px] text-light-on-surface-variant">
            search
          </span>
          <input
            type="text"
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search trench, wool, silk, trousers..."
            className="flex-1 bg-transparent font-body text-body-lg text-light-on-surface placeholder:text-light-outline focus:outline-none"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close search"
            className="w-9 h-9 rounded-full flex items-center justify-center text-light-on-surface-variant hover:text-light-on-surface"
          >
            <span className="material-symbols-outlined text-[20px]">close</span>
          </button>
        </div>

        <div className="max-h-[60vh] overflow-y-auto p-gutter-lg grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
          {matches.length === 0 ? (
            <p className="col-span-full py-gutter-lg text-center font-body text-body-md text-light-on-surface-variant">
              No pieces match “{query}”. Try wool, silk, or trench.
            </p>
          ) : (
            matches.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  onClose();
                  onSelectProduct(item);
                }}
                className="flex items-center gap-gutter-md p-gutter-sm bg-light-surface-container-lowest border border-light-outline-variant/40 rounded-sm hover:border-light-primary transition-colors text-left"
              >
                <div className="w-16 aspect-[3/4] shrink-0 overflow-hidden rounded-xs bg-light-surface-container-low">
                  <ResilientImage
                    src={item.image}
                    alt={item.name}
                    fallbackLabel={item.name}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="min-w-0">
                  <h4 className="font-title text-title-md text-light-on-surface truncate">
                    {item.name}
                  </h4>
                  <p className="font-body text-body-md text-light-on-surface-variant">
                    {item.material}
                  </p>
                  <span className="font-mono text-mono-sm tabular-nums text-light-primary">
                    {formatPrice(item.priceUsd, currency)}
                  </span>
                </div>
              </button>
            ))
          )}
        </div>
      </div>
    </div>
  );
}

interface WishlistDrawerProps {
  open: boolean;
  wishlistIds: string[];
  currency: CurrencyCode;
  onClose: () => void;
  onRemove: (productId: string) => void;
  onMoveToBag: (product: ProductItem) => void;
}

export function WishlistDrawer({
  open,
  wishlistIds,
  currency,
  onClose,
  onRemove,
  onMoveToBag,
}: WishlistDrawerProps) {
  if (!open) return null;

  const savedProducts = PRODUCTS.filter((p) => wishlistIds.includes(p.id));

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-deep-charcoal/45 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-label="Saved Wishlist"
    >
      <div className="fixed inset-0" onClick={onClose} />
      <aside className="relative z-10 w-full max-w-md bg-light-surface h-full flex flex-col border-l border-light-outline-variant/50 shadow-2xl">
        <div className="px-gutter-lg py-gutter-lg border-b border-light-outline-variant/40 flex items-center justify-between bg-light-surface-container-lowest">
          <div>
            <span className="font-mono text-mono-sm uppercase tracking-widest text-light-primary">
              Saved Archive
            </span>
            <h2 className="font-headline text-headline-md text-light-on-surface">
              Wishlist ({savedProducts.length})
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close wishlist"
            className="w-10 h-10 rounded-full flex items-center justify-center text-light-on-surface hover:bg-light-surface-container-highest transition-colors"
          >
            <span className="material-symbols-outlined text-[20px]">close</span>
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-gutter-lg py-gutter-lg flex flex-col gap-gutter-md">
          {savedProducts.length === 0 ? (
            <div className="py-section text-center flex flex-col items-center gap-gutter-sm">
              <span className="material-symbols-outlined text-[32px] text-light-outline">
                favorite
              </span>
              <p className="font-headline text-headline-md text-light-on-surface">
                No saved silhouettes yet.
              </p>
              <p className="font-body text-body-md text-light-on-surface-variant">
                Tap the heart icon on any garment to curate your personal archive.
              </p>
            </div>
          ) : (
            savedProducts.map((item) => (
              <div
                key={item.id}
                className="flex gap-gutter-md p-gutter-md bg-light-surface-container-lowest border border-light-outline-variant/40 rounded-sm"
              >
                <div className="w-20 aspect-[3/4] shrink-0 overflow-hidden rounded-xs bg-light-surface-container-low">
                  <ResilientImage
                    src={item.image}
                    alt={item.name}
                    fallbackLabel={item.name}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="flex-1 flex flex-col justify-between">
                  <div>
                    <h3 className="font-title text-title-md text-light-on-surface">
                      {item.name}
                    </h3>
                    <span className="font-mono text-mono-sm tabular-nums text-light-on-surface-variant">
                      {formatPrice(item.priceUsd, currency)}
                    </span>
                  </div>
                  <div className="flex items-center gap-gutter-sm pt-2">
                    <button
                      type="button"
                      onClick={() => onMoveToBag(item)}
                      className="px-3 py-1.5 bg-light-inverse-surface text-light-inverse-on-surface rounded-xs font-label text-label-sm uppercase tracking-widest hover:bg-light-primary transition-colors"
                    >
                      Move to Bag
                    </button>
                    <button
                      type="button"
                      onClick={() => onRemove(item.id)}
                      className="font-label text-label-sm uppercase tracking-widest text-light-on-surface-variant hover:text-light-error"
                    >
                      Remove
                    </button>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      </aside>
    </div>
  );
}

interface AccountDrawerProps {
  open: boolean;
  orders: OrderRecord[];
  currency: CurrencyCode;
  onClose: () => void;
}

export function AccountDrawer({
  open,
  orders,
  currency,
  onClose,
}: AccountDrawerProps) {
  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-deep-charcoal/45 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-label="Clientele Account"
    >
      <div className="fixed inset-0" onClick={onClose} />
      <aside className="relative z-10 w-full max-w-md bg-light-surface h-full flex flex-col border-l border-light-outline-variant/50 shadow-2xl">
        <div className="px-gutter-lg py-gutter-lg border-b border-light-outline-variant/40 flex items-center justify-between bg-light-surface-container-lowest">
          <div>
            <span className="font-mono text-mono-sm uppercase tracking-widest text-light-primary">
              VÉRON Clientele
            </span>
            <h2 className="font-headline text-headline-md text-light-on-surface">
              Private Salon Profile
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close account drawer"
            className="w-10 h-10 rounded-full flex items-center justify-center text-light-on-surface hover:bg-light-surface-container-highest transition-colors"
          >
            <span className="material-symbols-outlined text-[20px]">close</span>
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-gutter-lg py-gutter-lg flex flex-col gap-gutter-lg">
          <div className="p-gutter-lg bg-light-surface-container-lowest border border-light-outline-variant/40 rounded-sm">
            <span className="font-mono text-mono-sm uppercase tracking-widest text-light-on-surface-variant">
              Primary Salon
            </span>
            <p className="font-headline text-headline-md text-light-on-surface mt-1">
              Paris Marais Flagship
            </p>
            <p className="font-body text-body-md text-light-on-surface-variant mt-1">
              Edition 04 Private Preview Access · Complimentary Tailoring Enabled
            </p>
          </div>

          <div className="flex flex-col gap-gutter-sm">
            <span className="font-label text-label-sm uppercase tracking-widest text-light-on-surface-variant">
              Order History
            </span>
            {orders.map((order) => (
              <div
                key={order.id}
                className="p-gutter-md bg-light-surface-container-lowest border border-light-outline-variant/40 rounded-sm flex flex-col gap-1"
              >
                <div className="flex items-center justify-between">
                  <span className="font-mono text-mono-sm text-light-primary">
                    Order #{order.id}
                  </span>
                  <span className="font-mono text-mono-sm text-light-on-surface-variant">
                    {order.date}
                  </span>
                </div>
                <p className="font-body text-body-md text-light-on-surface">
                  {order.itemsSummary}
                </p>
                <div className="flex items-center justify-between pt-1">
                  <span className="font-mono text-mono-sm text-light-on-surface-variant">
                    {order.status}
                  </span>
                  <span className="font-mono text-mono-md tabular-nums text-light-on-surface">
                    {formatPrice(order.totalUsd, currency)}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </aside>
    </div>
  );
}

interface LookbookModalProps {
  look: SocialLook | null;
  currency: CurrencyCode;
  onClose: () => void;
  onInspectProduct: (product: ProductItem) => void;
}

export function LookbookModal({
  look,
  currency,
  onClose,
  onInspectProduct,
}: LookbookModalProps) {
  if (!look) return null;
  const featured = PRODUCTS.find((p) => p.id === look.featuredProductId);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-gutter-md bg-deep-charcoal/55 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-label="Editorial Look"
    >
      <div className="fixed inset-0" onClick={onClose} />
      <div className="relative z-10 w-full max-w-3xl bg-light-surface border border-light-outline-variant/60 rounded-sm overflow-hidden shadow-2xl grid grid-cols-1 md:grid-cols-12">
        <button
          type="button"
          onClick={onClose}
          aria-label="Close lookbook preview"
          className="absolute top-3 right-3 z-20 w-9 h-9 rounded-full bg-light-surface-container-lowest/90 flex items-center justify-center text-light-on-surface hover:text-light-primary"
        >
          <span className="material-symbols-outlined text-[18px]">close</span>
        </button>

        <div className="md:col-span-7 aspect-square bg-light-surface-container-low">
          <ResilientImage
            src={look.image}
            alt={look.alt}
            fallbackLabel={look.location}
            className="w-full h-full object-cover"
          />
        </div>

        <div className="md:col-span-5 p-gutter-lg flex flex-col justify-between gap-gutter-lg bg-light-surface-container-lowest">
          <div className="flex flex-col gap-gutter-sm">
            <span className="font-mono text-mono-sm uppercase tracking-widest text-light-primary">
              {look.handle} · {look.location}
            </span>
            <p className="font-body text-body-lg text-light-on-surface text-pretty">
              {look.caption}
            </p>
          </div>

          {featured && (
            <div className="p-gutter-md bg-light-surface border border-light-outline-variant/50 rounded-sm flex flex-col gap-gutter-sm">
              <span className="font-mono text-mono-sm uppercase tracking-widest text-light-on-surface-variant">
                Featured Garment
              </span>
              <div className="flex items-center justify-between gap-2">
                <span className="font-title text-title-md text-light-on-surface">
                  {featured.name}
                </span>
                <span className="font-mono text-mono-md tabular-nums text-light-on-surface">
                  {formatPrice(featured.priceUsd, currency)}
                </span>
              </div>
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onInspectProduct(featured);
                }}
                className="w-full py-2.5 bg-light-inverse-surface text-light-inverse-on-surface rounded-xs font-label text-label-sm uppercase tracking-widest hover:bg-light-primary transition-colors"
              >
                Shop This Piece
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

interface SupportModalProps {
  articleId: string | null;
  onClose: () => void;
}

export function SupportModal({ articleId, onClose }: SupportModalProps) {
  if (!articleId || !SUPPORT_ARTICLES[articleId]) return null;
  const article = SUPPORT_ARTICLES[articleId];

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-gutter-md bg-deep-charcoal/50 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-label={article.title}
    >
      <div className="fixed inset-0" onClick={onClose} />
      <div className="relative z-10 w-full max-w-lg bg-light-surface-container-lowest border border-light-outline-variant/60 rounded-sm p-gutter-xl shadow-2xl flex flex-col gap-gutter-md">
        <div className="flex items-start justify-between gap-gutter-md">
          <div>
            <span className="font-mono text-mono-sm uppercase tracking-widest text-light-primary">
              {article.eyebrow}
            </span>
            <h2 className="font-headline text-headline-md text-light-on-surface mt-1">
              {article.title}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close support notice"
            className="w-9 h-9 rounded-full flex items-center justify-center text-light-on-surface hover:bg-light-surface-container-high"
          >
            <span className="material-symbols-outlined text-[18px]">close</span>
          </button>
        </div>

        <p className="font-body text-body-lg text-light-on-surface">
          {article.summary}
        </p>

        <ul className="flex flex-col gap-gutter-sm border-t border-light-outline-variant/40 pt-gutter-md">
          {article.details.map((line) => (
            <li
              key={line}
              className="font-body text-body-md text-light-on-surface-variant flex items-start gap-2"
            >
              <span className="text-light-primary font-mono text-mono-sm mt-0.5">—</span>
              <span>{line}</span>
            </li>
          ))}
        </ul>

        <button
          type="button"
          onClick={onClose}
          className="mt-gutter-sm self-start px-gutter-xl py-2.5 bg-light-inverse-surface text-light-inverse-on-surface rounded-xs font-label text-label-sm uppercase tracking-widest hover:bg-light-primary transition-colors"
        >
          Close
        </button>
      </div>
    </div>
  );
}
