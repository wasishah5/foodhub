import { Pizza, Coffee, Sandwich, IceCream, Salad, Beef, LayoutGrid } from 'lucide-react';

const categories = [
  { name: 'All', icon: LayoutGrid },
  { name: 'Pizza', icon: Pizza },
  { name: 'Coffee', icon: Coffee },
  { name: 'Burgers', icon: Sandwich },
  { name: 'Desserts', icon: IceCream },
  { name: 'Healthy', icon: Salad },
  { name: 'Steaks', icon: Beef },
];

interface CategoriesProps {
  active: string;
  onSelect: (category: string) => void;
}

export default function Categories({ active, onSelect }: CategoriesProps) {
  return (
    <div id="restaurants" className="py-12">
      <div className="max-w-7xl mx-auto px-4">
        <h2 className="font-display text-3xl font-semibold text-ink mb-6">
          Browse by category
        </h2>
        <div className="flex gap-3 overflow-x-auto pb-2 -mx-1 px-1">
          {categories.map((category) => {
            const isActive = active === category.name;
            return (
              <button
                key={category.name}
                onClick={() => onSelect(category.name)}
                className={`flex items-center gap-2 shrink-0 px-4 py-2.5 rounded-full border transition-colors ${
                  isActive
                    ? 'bg-ink text-cream border-ink'
                    : 'bg-white text-ink border-line hover:border-ember/50'
                }`}
              >
                <category.icon className="h-4 w-4" strokeWidth={2} />
                <span className="text-sm font-medium">{category.name}</span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
