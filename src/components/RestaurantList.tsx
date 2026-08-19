import { restaurants } from '../data/restaurants';
import RestaurantCard from './RestaurantCard';

interface RestaurantListProps {
  searchQuery: string;
  category: string;
  onSelectRestaurant: (id: number) => void;
}

export default function RestaurantList({
  searchQuery,
  category,
  onSelectRestaurant,
}: RestaurantListProps) {
  const query = searchQuery.trim().toLowerCase();

  const filtered = restaurants.filter((r) => {
    const matchesCategory = category === 'All' || r.category === category;
    if (!matchesCategory) return false;
    if (!query) return true;
    const haystack = [
      r.name,
      r.cuisine,
      ...r.menu.map((m) => m.name),
    ]
      .join(' ')
      .toLowerCase();
    return haystack.includes(query);
  });

  return (
    <div className="py-8">
      <div className="max-w-7xl mx-auto px-4">
        <h2 className="font-display text-3xl font-semibold text-ink mb-8">
          {query ? `Results for "${searchQuery}"` : 'Popular restaurants'}
        </h2>

        {filtered.length === 0 ? (
          <div className="text-center py-16 border border-dashed border-line rounded-2xl">
            <p className="font-display text-xl text-ink mb-1">Nothing on the menu here</p>
            <p className="text-ink/50 text-sm">
              Try a different search term or category.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map((restaurant) => (
              <RestaurantCard
                key={restaurant.id}
                restaurant={restaurant}
                onClick={() => onSelectRestaurant(restaurant.id)}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
