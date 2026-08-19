import { CheckCircle2 } from 'lucide-react';

interface OrderConfirmationProps {
  orderNumber: string;
  onBackToHome: () => void;
}

export default function OrderConfirmation({
  orderNumber,
  onBackToHome,
}: OrderConfirmationProps) {
  return (
    <div className="max-w-md mx-auto px-4 py-20 text-center">
      <div className="mx-auto h-14 w-14 rounded-full bg-sage-light flex items-center justify-center mb-6">
        <CheckCircle2 className="h-7 w-7 text-sage" />
      </div>
      <h1 className="font-display text-3xl font-semibold text-ink mb-2">
        Order placed!
      </h1>
      <p className="text-ink/60 mb-8">
        Your food is on its way. We'll have it at your door soon.
      </p>

      <div className="bg-white border border-line rounded-2xl p-6">
        <p className="text-xs text-ink/50 mb-1">Order number</p>
        <p className="tag-stamp text-2xl font-medium text-ink">{orderNumber}</p>
      </div>

      <button
        onClick={onBackToHome}
        className="mt-8 bg-ember hover:bg-ember-dark text-white font-medium px-7 py-3 rounded-full transition-colors"
      >
        Back to restaurants
      </button>
    </div>
  );
}
