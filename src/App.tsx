import { useState } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { Catalog } from './components/Catalog';
import { Studio3D } from './components/Studio3D';
import { StoryAndFooter } from './components/StoryAndFooter';
import { QuickViewModal } from './components/QuickViewModal';
import { CartDrawer } from './components/CartDrawer';
import { PRODUCTS } from './data/products';
import type { CartItem, CustomDesignSpecs, Product, ProductCategory } from './types';

export function App() {
  const [selectedCategory, setSelectedCategory] = useState<ProductCategory>('Todos');
  const [searchQuery, setSearchQuery] = useState('');
  const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(null);
  const [cartOpen, setCartOpen] = useState(false);
  const [cartItems, setCartItems] = useState<CartItem[]>([]);

  const handleAddCatalogToCart = (product: Product) => {
    setCartItems((prev) => {
      const existing = prev.find((item) => item.cartId === product.id);
      if (existing) {
        return prev.map((item) =>
          item.cartId === product.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [
        ...prev,
        {
          cartId: product.id,
          type: 'catalog',
          name: product.name,
          price: product.price,
          quantity: 1,
          image: product.image,
          category: product.category,
          material: product.material,
          recommendedAge: product.recommendedAge,
        },
      ];
    });
  };

  const handleAddCustomToCart = (specs: CustomDesignSpecs, price: number) => {
    const colorSignature = specs.partColors.map((p) => `${p.key}:${p.color}`).join('|');
    const customKey = `custom-${specs.modelId}-${specs.materialId}-${colorSignature}-${specs.customBeadCount ?? 0}-${specs.fastenerId}`;
    setCartItems((prev) => {
      const existing = prev.find((item) => item.cartId === customKey);
      if (existing) {
        return prev.map((item) =>
          item.cartId === customKey ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [
        ...prev,
        {
          cartId: customKey,
          type: 'custom',
          name: `Diseño 3D: ${specs.modelName}`,
          price,
          quantity: 1,
          customSpecs: specs,
        },
      ];
    });
    setCartOpen(true);
  };

  const handleUpdateQuantity = (cartId: string, delta: number) => {
    setCartItems((prev) =>
      prev
        .map((item) =>
          item.cartId === cartId ? { ...item, quantity: item.quantity + delta } : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const handleRemoveItem = (cartId: string) => {
    setCartItems((prev) => prev.filter((item) => item.cartId !== cartId));
  };

  const handleClearCart = () => {
    setCartItems([]);
  };

  const totalCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <div className="min-h-screen bg-[#FAF6F0] text-[#2C221E]">
      <Navbar
        cartCount={totalCount}
        onOpenCart={() => setCartOpen(true)}
        onSelectCategory={setSelectedCategory}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
      />

      <main>
        <Hero />
        <Catalog
          products={PRODUCTS}
          selectedCategory={selectedCategory}
          onSelectCategory={setSelectedCategory}
          searchQuery={searchQuery}
          onQuickView={setQuickViewProduct}
          onAddToCart={handleAddCatalogToCart}
        />
        <Studio3D onAddCustomToCart={handleAddCustomToCart} />
        <StoryAndFooter />
      </main>

      <QuickViewModal
        product={quickViewProduct}
        onClose={() => setQuickViewProduct(null)}
        onAddToCart={handleAddCatalogToCart}
      />

      <CartDrawer
        isOpen={cartOpen}
        onClose={() => setCartOpen(false)}
        items={cartItems}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveItem}
        onClearCart={handleClearCart}
      />
    </div>
  );
}

export default App;
