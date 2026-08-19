import { X, Plus, Minus, Trash2, ShoppingBag } from 'lucide-react';
import { useCart } from '../context/CartContext';

interface CartDrawerProps {
  onClose: () => void;
  onCheckout: () => void;
}

const DELIVERY_FEE = 2.99;

export default function CartDrawer({ onClose, onCheckout }: CartDrawerProps) {
  const { lines, restaurantName, updateQuantity, removeItem, subtotal } = useCart();
  const total = lines.length > 0 ? subtotal + DELIVERY_FEE : 0;

  return (
    <div className="fixed inset-0 z-[60] flex justify-end">
      <div className="absolute inset-0 bg-ink/40" onClick={onClose} />

      <div className="relative w-full max-w-md h-full bg-cream flex flex-col shadow-2xl">
        <div className="flex items-center justify-between px-5 py-4 border-b border-line">
          <h2 className="font-display text-xl font-semibold text-ink">Your order</h2>
          <button
            onClick={onClose}
            className="p-1.5 hover:bg-ink/5 rounded-full"
            aria-label="Close cart"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {lines.length === 0 ? (
          <div className="flex-1 flex flex-col items-center justify-center px-6 text-center">
            <ShoppingBag className="h-10 w-10 text-ink/25 mb-3" />
            <p className="font-display text-lg text-ink">Your cart is empty</p>
            <p className="text-ink/50 text-sm mt-1">
              Add a dish from a restaurant to get started.
            </p>
          </div>
        ) : (
          <>
            <div className="px-5 pt-4">
              <p className="text-xs text-ink/50">Ordering from</p>
              <p className="font-semibold text-ink">{restaurantName}</p>
            </div>

            <div className="flex-1 overflow-y-auto px-5 py-4 space-y-4">
              {lines.map((line) => (
                <div key={line.item.id} className="flex gap-3">
                  <img
                    src={`${line.item.image}?auto=format&fit=crop&w=200&q=80`}
                    alt={line.item.name}
                    className="h-16 w-16 rounded-lg object-cover shrink-0"
                  />
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-2">
                      <p className="font-medium text-ink text-sm leading-snug">
                        {line.item.name}
                      </p>
                      <button
                        onClick={() => removeItem(line.item.id)}
                        className="text-ink/30 hover:text-ember shrink-0"
                        aria-label={`Remove ${line.item.name}`}
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                    <div className="flex items-center justify-between mt-2">
                      <div className="flex items-center gap-2 bg-white border border-line rounded-full px-1">
                        <button
                          onClick={() => updateQuantity(line.item.id, line.quantity - 1)}
                          className="p-1 hover:bg-ink/5 rounded-full"
                          aria-label="Decrease quantity"
                        >
                          <Minus className="h-3.5 w-3.5" />
                        </button>
                        <span className="text-xs font-medium w-4 text-center">
                          {line.quantity}
                        </span>
                        <button
                          onClick={() => updateQuantity(line.item.id, line.quantity + 1)}
                          className="p-1 hover:bg-ink/5 rounded-full"
                          aria-label="Increase quantity"
                        >
                          <Plus className="h-3.5 w-3.5" />
                        </button>
                      </div>
                      <span className="font-mono text-sm text-ink">
                        ${(line.item.price * line.quantity).toFixed(2)}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="receipt-edge" />
            <div className="px-5 py-4 border-t border-dashed border-line space-y-1.5">
              <div className="flex justify-between text-sm text-ink/60">
                <span>Subtotal</span>
                <span className="font-mono">${subtotal.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-sm text-ink/60">
                <span>Delivery fee</span>
                <span className="font-mono">${DELIVERY_FEE.toFixed(2)}</span>
              </div>
              <div className="flex justify-between font-semibold text-ink pt-1.5">
                <span>Total</span>
                <span className="font-mono">${total.toFixed(2)}</span>
              </div>
              <button
                onClick={onCheckout}
                className="w-full mt-3 bg-ember hover:bg-ember-dark text-white font-medium py-3 rounded-full transition-colors"
              >
                Go to checkout
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
