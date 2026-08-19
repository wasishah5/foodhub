import { ShoppingBag, Search, ChefHat } from 'lucide-react';

interface NavbarProps {
  searchQuery: string;
  onSearchChange: (value: string) => void;
  onLogoClick: () => void;
  onCartClick: () => void;
  cartCount: number;
}

export default function Navbar({
  searchQuery,
  onSearchChange,
  onLogoClick,
  onCartClick,
  cartCount,
}: NavbarProps) {
  return (
    <nav className="fixed top-0 left-0 right-0 bg-cream/95 backdrop-blur border-b border-line z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16 gap-4">
          <button
            onClick={onLogoClick}
            className="flex items-center gap-2 shrink-0"
          >
            <ChefHat className="h-6 w-6 text-ember" strokeWidth={2.25} />
            <span className="font-display font-semibold text-2xl text-ink tracking-tight">
              FoodHub
            </span>
          </button>

          <div className="flex-1 max-w-2xl">
            <div className="relative">
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => onSearchChange(e.target.value)}
                placeholder="Search restaurants or dishes"
                className="w-full pl-4 pr-10 py-2 rounded-full border border-line bg-white focus:outline-none focus:ring-2 focus:ring-ember/40 focus:border-ember text-sm"
              />
              <Search className="absolute right-3.5 top-2.5 text-ink/40 h-4 w-4" />
            </div>
          </div>

          <div className="flex items-center">
            <button
              onClick={onCartClick}
              className="relative p-2 hover:bg-ember-light rounded-full transition-colors"
              aria-label="Open cart"
            >
              <ShoppingBag className="h-6 w-6 text-ink" />
              {cartCount > 0 && (
                <span className="tag-stamp absolute -top-0.5 -right-0.5 bg-ember text-white text-[10px] font-medium rounded-full h-5 w-5 flex items-center justify-center">
                  {cartCount > 9 ? '9+' : cartCount}
                </span>
              )}
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
}
