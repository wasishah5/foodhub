interface HeroProps {
  onOrderNow: () => void;
}

export default function Hero({ onOrderNow }: HeroProps) {
  return (
    <div className="relative overflow-hidden bg-ink">
      <div
        className="absolute inset-0 opacity-25"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1504674900247-0877df9cc836')",
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      />
      <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/80 to-ink/40" />

      <div className="relative max-w-7xl mx-auto px-4 py-24 sm:py-32">
        <p className="tag-stamp text-mustard text-xs uppercase mb-4">
          Open now · delivering to your block
        </p>
        <h1 className="font-display text-5xl sm:text-6xl font-semibold text-cream max-w-2xl leading-[1.05]">
          Order what your neighborhood is cooking.
        </h1>
        <p className="text-cream/70 text-lg mt-5 max-w-xl">
          Real menus from real kitchens nearby — pizza, coffee, steaks, and
          everything between. Pick a plate, we'll get it to your door.
        </p>
        <button
          onClick={onOrderNow}
          className="mt-8 bg-ember hover:bg-ember-dark text-white px-7 py-3 rounded-full text-base font-medium transition-colors"
        >
          Browse restaurants
        </button>
      </div>
    </div>
  );
}
