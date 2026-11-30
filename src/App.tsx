'use client';

import { useEffect, useState } from 'react';
import { Atelier3DSection } from './components/Atelier3DSection';
import { BrandStorySection } from './components/BrandStorySection';
import { CollectionsSection } from './components/CollectionsSection';
import {
  AccountDrawer,
  BagDrawer,
  BagItem,
  LookbookModal,
  OrderRecord,
  ProductModal,
  SearchModal,
  SupportModal,
  WishlistDrawer,
} from './components/DrawersAndModals';
import { FeaturedCatalog } from './components/FeaturedCatalog';
import { Footer } from './components/Footer';
import { HeroCampaign } from './components/HeroCampaign';
import { Navbar } from './components/Navbar';
import { TrendingAndSocial } from './components/TrendingAndSocial';
import {
  CapsuleSlug,
  CurrencyCode,
  ProductCategory,
  ProductItem,
  PRODUCTS,
  SocialLook,
} from './data/veronData';

export default function App() {
  const [activeSection, setActiveSection] = useState('hero');
  const [activeCategory, setActiveCategory] = useState<ProductCategory>('All');
  const [activeCapsule, setActiveCapsule] = useState<CapsuleSlug | null>(null);
  const [showAllProducts, setShowAllProducts] = useState(false);
  const [currency, setCurrency] = useState<CurrencyCode>('USD');

  // Pre-populated with 2 signature items matching the Stitch design bag badge
  const [bagItems, setBagItems] = useState<BagItem[]>([
    {
      key: 'bonded-trench-coat__Soft Sand__M',
      productId: 'bonded-trench-coat',
      color: 'Soft Sand',
      size: 'M',
      quantity: 1,
    },
    {
      key: 'pleated-poplin-trousers__Warm Ivory__M',
      productId: 'pleated-poplin-trousers',
      color: 'Warm Ivory',
      size: 'M',
      quantity: 1,
    },
  ]);

  const [wishlistIds, setWishlistIds] = useState<string[]>(['ribbed-merino-silk-knit']);
  const [orders, setOrders] = useState<OrderRecord[]>([
    {
      id: 'VRN-3819',
      date: 'Oct 14, 2026',
      status: 'Delivered — Paris Marais Courier',
      totalUsd: 540,
      itemsSummary: '1× Cropped Studio Blazer (M)',
    },
  ]);

  const [bagOpen, setBagOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [wishlistOpen, setWishlistOpen] = useState(false);
  const [accountOpen, setAccountOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<{
    product: ProductItem;
    color: string;
  } | null>(null);
  const [selectedLook, setSelectedLook] = useState<SocialLook | null>(null);
  const [supportArticleId, setSupportArticleId] = useState<string | null>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  useEffect(() => {
    const sections = ['hero', 'collections', 'featured', 'story', 'immersive-3d', 'trending'];
    const handleScroll = () => {
      const scrollY = window.scrollY + 140;
      for (let i = sections.length - 1; i >= 0; i--) {
        const el = document.getElementById(sections[i]);
        if (el && el.offsetTop <= scrollY) {
          setActiveSection(sections[i]);
          break;
        }
      }
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setBagOpen(false);
        setSearchOpen(false);
        setWishlistOpen(false);
        setAccountOpen(false);
        setSelectedProduct(null);
        setSelectedLook(null);
        setSupportArticleId(null);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  useEffect(() => {
    if (!toastMessage) return;
    const timer = window.setTimeout(() => setToastMessage(null), 2600);
    return () => window.clearTimeout(timer);
  }, [toastMessage]);

  const bagCount = bagItems.reduce((sum, item) => sum + item.quantity, 0);

  const addToBag = (product: ProductItem, color: string, size = 'M') => {
    const resolvedColor = color || product.swatches[0]?.name || product.defaultColorLabel;
    const key = `${product.id}__${resolvedColor}__${size}`;
    setBagItems((prev) => {
      const existing = prev.find((i) => i.key === key);
      if (existing) {
        return prev.map((i) => (i.key === key ? { ...i, quantity: i.quantity + 1 } : i));
      }
      return [...prev, { key, productId: product.id, color: resolvedColor, size, quantity: 1 }];
    });
    setToastMessage(`${product.name} (${resolvedColor}) added to bag`);
  };

  const updateBagQty = (key: string, delta: number) => {
    setBagItems((prev) =>
      prev
        .map((i) => (i.key === key ? { ...i, quantity: i.quantity + delta } : i))
        .filter((i) => i.quantity > 0)
    );
  };

  const removeBagItem = (key: string) => {
    setBagItems((prev) => prev.filter((i) => i.key !== key));
  };

  const toggleWishlist = (productId: string) => {
    setWishlistIds((prev) =>
      prev.includes(productId) ? prev.filter((id) => id !== productId) : [...prev, productId]
    );
  };

  const handlePlaceOrder = (order: OrderRecord) => {
    setOrders((prev) => [order, ...prev]);
    setBagItems([]);
  };

  return (
    <div className="min-h-screen flex flex-col bg-light-surface text-light-on-surface">
      <Navbar
        activeSection={activeSection}
        bagCount={bagCount}
        wishlistCount={wishlistIds.length}
        onSelectCategory={(cat) => {
          setActiveCapsule(null);
          setActiveCategory(cat);
        }}
        onOpenSearch={() => setSearchOpen(true)}
        onOpenAccount={() => setAccountOpen(true)}
        onOpenWishlist={() => setWishlistOpen(true)}
        onOpenBag={() => setBagOpen(true)}
      />

      <main className="flex-1">
        <HeroCampaign />

        <CollectionsSection
          onSelectCollection={(cat) => {
            setActiveCapsule(null);
            setActiveCategory(cat);
          }}
        />

        <FeaturedCatalog
          products={PRODUCTS}
          currency={currency}
          activeCategory={activeCategory}
          activeCapsule={activeCapsule}
          showAll={showAllProducts}
          wishlistIds={wishlistIds}
          onCategoryChange={setActiveCategory}
          onClearCapsule={() => setActiveCapsule(null)}
          onToggleShowAll={() => {
            setActiveCapsule(null);
            setActiveCategory('All');
            setShowAllProducts((prev) => !prev);
          }}
          onToggleWishlist={toggleWishlist}
          onQuickAdd={(product, color) => addToBag(product, color, 'M')}
          onOpenProduct={(product, color) => setSelectedProduct({ product, color })}
        />

        <BrandStorySection />

        <Atelier3DSection />

        <TrendingAndSocial
          onSelectCapsule={(capsule) => {
            setActiveCategory('All');
            setActiveCapsule(capsule);
          }}
          onOpenLook={(look) => setSelectedLook(look)}
        />
      </main>

      <Footer
        currency={currency}
        onCurrencyChange={setCurrency}
        onSelectCategory={(cat) => {
          setActiveCapsule(null);
          setActiveCategory(cat);
        }}
        onOpenSupport={(id) => setSupportArticleId(id)}
      />

      {/* Interactive Toast Notification for Quick Add */}
      {toastMessage && (
        <div
          role="status"
          className="fixed bottom-6 right-6 z-40 px-gutter-lg py-3 bg-light-inverse-surface text-light-inverse-on-surface rounded-sm shadow-lg flex items-center gap-gutter-sm"
        >
          <span className="material-symbols-outlined text-[18px] text-light-primary-container">
            check_circle
          </span>
          <span className="font-body text-body-md">{toastMessage}</span>
          <button
            type="button"
            onClick={() => {
              setToastMessage(null);
              setBagOpen(true);
            }}
            className="ml-2 font-label text-label-sm uppercase tracking-widest text-warm-ivory underline underline-offset-4 hover:text-soft-sand"
          >
            View Bag
          </button>
        </div>
      )}

      {/* Drawers & Modals */}
      <BagDrawer
        open={bagOpen}
        items={bagItems}
        currency={currency}
        onClose={() => setBagOpen(false)}
        onUpdateQty={updateBagQty}
        onRemoveItem={removeBagItem}
        onPlaceOrder={handlePlaceOrder}
      />

      <ProductModal
        product={selectedProduct?.product || null}
        initialColor={selectedProduct?.color || ''}
        currency={currency}
        isWishlisted={
          selectedProduct ? wishlistIds.includes(selectedProduct.product.id) : false
        }
        onClose={() => setSelectedProduct(null)}
        onAddToBag={addToBag}
        onToggleWishlist={toggleWishlist}
      />

      <SearchModal
        open={searchOpen}
        currency={currency}
        onClose={() => setSearchOpen(false)}
        onSelectProduct={(product) =>
          setSelectedProduct({
            product,
            color: product.swatches[0]?.name || product.defaultColorLabel,
          })
        }
      />

      <WishlistDrawer
        open={wishlistOpen}
        wishlistIds={wishlistIds}
        currency={currency}
        onClose={() => setWishlistOpen(false)}
        onRemove={toggleWishlist}
        onMoveToBag={(product) => {
          addToBag(product, product.swatches[0]?.name || product.defaultColorLabel, 'M');
          toggleWishlist(product.id);
        }}
      />

      <AccountDrawer
        open={accountOpen}
        orders={orders}
        currency={currency}
        onClose={() => setAccountOpen(false)}
      />

      <LookbookModal
        look={selectedLook}
        currency={currency}
        onClose={() => setSelectedLook(null)}
        onInspectProduct={(product) =>
          setSelectedProduct({
            product,
            color: product.swatches[0]?.name || product.defaultColorLabel,
          })
        }
      />

      <SupportModal
        articleId={supportArticleId}
        onClose={() => setSupportArticleId(null)}
      />
    </div>
  );
}
