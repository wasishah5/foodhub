import { Star, Clock, MapPin } from 'lucide-react';
import { Restaurant } from '../types';

interface RestaurantCardProps {
  restaurant: Restaurant;
  onClick: () => void;
}

export default function RestaurantCard({ restaurant, onClick }: RestaurantCardProps) {
  const { name, image, rating, deliveryTime, cuisine, priceRange, distance } = restaurant;

  return (
    <button
      onClick={onClick}
      className="text-left bg-white rounded-2xl border border-line hover:border-ember/40 hover:shadow-lg transition-all overflow-hidden group"
    >
      <div className="relative h-44 overflow-hidden">
        <img
          src={`${image}?auto=format&fit=crop&w=600&q=80`}
          alt={name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
        />
        <div className="absolute top-3 right-3 bg-white/95 px-2 py-1 rounded-full text-xs font-semibold flex items-center gap-1">
          <Star className="h-3.5 w-3.5 text-mustard fill-mustard" />
          {rating}
        </div>
      </div>
      <div className="p-4">
        <div className="flex items-start justify-between gap-2">
          <h3 className="font-display font-semibold text-lg text-ink leading-snug">
            {name}
          </h3>
          <span className="tag-stamp text-xs text-ink/50 mt-1 shrink-0">
            {priceRange}
          </span>
        </div>
        <p className="text-ink/60 text-sm mt-0.5">{cuisine}</p>
        <div className="flex items-center gap-3 text-xs text-ink/50 mt-3">
          <span className="flex items-center gap-1">
            <Clock className="h-3.5 w-3.5" />
            {deliveryTime} min
          </span>
          <span className="flex items-center gap-1">
            <MapPin className="h-3.5 w-3.5" />
            {distance}
          </span>
        </div>
      </div>
    </button>
  );
}
