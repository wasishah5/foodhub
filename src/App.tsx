import { useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Categories from './components/Categories';
import RestaurantList from './components/RestaurantList';
import RestaurantDetail from './components/RestaurantDetail';
import CartDrawer from './components/CartDrawer';
import Checkout from './components/Checkout';
import OrderConfirmation from './components/OrderConfirmation';
import { CartProvider, useCart } from './context/CartContext';
import { View } from './types';

function AppShell() {
  const [view, setView] = useState<View>({ name: 'home' });
  const [searchQuery, setSearchQuery] = useState('');
  const [category, setCategory] = useState('All');
  const [cartOpen, setCartOpen] = useState(false);
  const { itemCount } = useCart();

  const goHome = () => {
    setView({ name: 'home' });
    setCartOpen(false);
  };

  return (
    <div className="min-h-screen bg-cream font-body">
      <Navbar
        searchQuery={searchQuery}
        onSearchChange={(value) => {
          setSearchQuery(value);
          if (view.name !== 'home') setView({ name: 'home' });
        }}
        onLogoClick={goHome}
        onCartClick={() => setCartOpen(true)}
        cartCount={itemCount}
      />

      <main className="pt-16">
        {view.name === 'home' && (
          <>
            <Hero
              onOrderNow={() =>
                document
                  .getElementById('restaurants')
                  ?.scrollIntoView({ behavior: 'smooth' })
              }
            />
            <Categories active={category} onSelect={setCategory} />
            <RestaurantList
              searchQuery={searchQuery}
              category={category}
              onSelectRestaurant={(id) => setView({ name: 'restaurant', restaurantId: id })}
            />
          </>
        )}

        {view.name === 'restaurant' && (
          <RestaurantDetail restaurantId={view.restaurantId} onBack={goHome} />
        )}

        {view.name === 'checkout' && (
          <Checkout
            onBack={() => setView({ name: 'home' })}
            onPlaceOrder={(orderNumber) => setView({ name: 'confirmation', orderNumber })}
          />
        )}

        {view.name === 'confirmation' && (
          <OrderConfirmation orderNumber={view.orderNumber} onBackToHome={goHome} />
        )}
      </main>

      {cartOpen && (
        <CartDrawer
          onClose={() => setCartOpen(false)}
          onCheckout={() => {
            setCartOpen(false);
            setView({ name: 'checkout' });
          }}
        />
      )}
    </div>
  );
}

function App() {
  return (
    <CartProvider>
      <AppShell />
    </CartProvider>
  );
}

export default App;
