import { ArrowLeft, Star, Clock, MapPin, Plus, Minus } from 'lucide-react';
import { restaurants } from '../data/restaurants';
import { useCart } from '../context/CartContext';

interface RestaurantDetailProps {
  restaurantId: number;
  onBack: () => void;
}

const tagStyles: Record<string, string> = {
  Bestseller: 'bg-mustard-light text-mustard',
  Spicy: 'bg-ember-light text-ember',
  Veg: 'bg-sage-light text-sage',
  New: 'bg-ink/10 text-ink',
};

export default function RestaurantDetail({ restaurantId, onBack }: RestaurantDetailProps) {
  const restaurant = restaurants.find((r) => r.id === restaurantId);
  const { lines, addItem, updateQuantity } = useCart();

  if (!restaurant) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-16 text-center">
        <p className="text-ink/60">Restaurant not found.</p>
        <button onClick={onBack} className="mt-4 text-ember font-medium">
          Back to restaurants
        </button>
      </div>
    );
  }

  const quantityFor = (itemId: string) =>
    lines.find((l) => l.item.id === itemId)?.quantity ?? 0;

  return (
    <div>
      <div className="relative h-64 sm:h-80">
        <img
          src={`${restaurant.image}?auto=format&fit=crop&w=1200&q=80`}
          alt={restaurant.name}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-ink/80 via-ink/20 to-transparent" />
        <button
          onClick={onBack}
          className="absolute top-4 left-4 bg-cream/90 hover:bg-cream p-2 rounded-full transition-colors"
          aria-label="Back"
        >
          <ArrowLeft className="h-5 w-5 text-ink" />
        </button>
        <div className="absolute bottom-4 left-4 right-4">
          <h1 className="font-display text-3xl sm:text-4xl font-semibold text-white">
            {restaurant.name}
          </h1>
          <p className="text-white/80 text-sm mt-1">{restaurant.cuisine}</p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4">
        <div className="flex flex-wrap gap-4 py-5 border-b border-line text-sm text-ink/60">
          <span className="flex items-center gap-1.5">
            <Star className="h-4 w-4 text-mustard fill-mustard" />
            {restaurant.rating}
          </span>
          <span className="flex items-center gap-1.5">
            <Clock className="h-4 w-4" />
            {restaurant.deliveryTime} min
          </span>
          <span className="flex items-center gap-1.5">
            <MapPin className="h-4 w-4" />
            {restaurant.distance}
          </span>
          <span className="tag-stamp">{restaurant.priceRange}</span>
        </div>

        <h2 className="font-display text-2xl font-semibold text-ink mt-8 mb-5">Menu</h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 pb-16">
          {restaurant.menu.map((item) => {
            const qty = quantityFor(item.id);
            return (
              <div
                key={item.id}
                className="flex gap-4 bg-white border border-line rounded-2xl p-3"
              >
                <img
                  src={`${item.image}?auto=format&fit=crop&w=300&q=80`}
                  alt={item.name}
                  className="h-24 w-24 rounded-xl object-cover shrink-0"
                />
                <div className="flex-1 min-w-0 flex flex-col">
                  <div className="flex items-start justify-between gap-2">
                    <h3 className="font-semibold text-ink leading-snug">{item.name}</h3>
                    {item.tag && (
                      <span
                        className={`tag-stamp text-[10px] px-2 py-0.5 rounded-full shrink-0 ${tagStyles[item.tag]}`}
                      >
                        {item.tag}
                      </span>
                    )}
                  </div>
                  <p className="text-ink/50 text-xs mt-1 line-clamp-2">{item.description}</p>
                  <div className="flex items-center justify-between mt-auto pt-2">
                    <span className="font-mono text-sm font-medium text-ink">
                      ${item.price.toFixed(2)}
                    </span>
                    {qty === 0 ? (
                      <button
                        onClick={() => addItem(restaurant.id, restaurant.name, item)}
                        className="bg-ember hover:bg-ember-dark text-white text-xs font-medium px-3 py-1.5 rounded-full transition-colors"
                      >
                        Add
                      </button>
                    ) : (
                      <div className="flex items-center gap-2 bg-ink/5 rounded-full px-1">
                        <button
                          onClick={() => updateQuantity(item.id, qty - 1)}
                          className="p-1.5 hover:bg-ink/10 rounded-full"
                          aria-label="Decrease quantity"
                        >
                          <Minus className="h-3.5 w-3.5" />
                        </button>
                        <span className="text-sm font-medium w-4 text-center">{qty}</span>
                        <button
                          onClick={() => addItem(restaurant.id, restaurant.name, item)}
                          className="p-1.5 hover:bg-ink/10 rounded-full"
                          aria-label="Increase quantity"
                        >
                          <Plus className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
