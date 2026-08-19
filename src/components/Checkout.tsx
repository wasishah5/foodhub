import { FormEvent, useState } from 'react';
import { ArrowLeft } from 'lucide-react';
import { useCart } from '../context/CartContext';

interface CheckoutProps {
  onBack: () => void;
  onPlaceOrder: (orderNumber: string) => void;
}

const DELIVERY_FEE = 2.99;

interface FormState {
  name: string;
  address: string;
  city: string;
  zip: string;
  phone: string;
  cardNumber: string;
  expiry: string;
  cvv: string;
}

const initialForm: FormState = {
  name: '',
  address: '',
  city: '',
  zip: '',
  phone: '',
  cardNumber: '',
  expiry: '',
  cvv: '',
};

function formatCardNumber(value: string) {
  const digits = value.replace(/\D/g, '').slice(0, 16);
  return digits.replace(/(.{4})/g, '$1 ').trim();
}

function formatExpiry(value: string) {
  const digits = value.replace(/\D/g, '').slice(0, 4);
  if (digits.length <= 2) return digits;
  return `${digits.slice(0, 2)}/${digits.slice(2)}`;
}

export default function Checkout({ onBack, onPlaceOrder }: CheckoutProps) {
  const { lines, restaurantName, subtotal, clearCart } = useCart();
  const [form, setForm] = useState<FormState>(initialForm);
  const [errors, setErrors] = useState<Partial<Record<keyof FormState, string>>>({});
  const [submitting, setSubmitting] = useState(false);

  const total = subtotal + DELIVERY_FEE;

  const setField = (field: keyof FormState, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }));
  };

  const validate = (): boolean => {
    const next: Partial<Record<keyof FormState, string>> = {};
    if (!form.name.trim()) next.name = 'Required';
    if (!form.address.trim()) next.address = 'Required';
    if (!form.city.trim()) next.city = 'Required';
    if (!/^\d{5}(-\d{4})?$/.test(form.zip.trim())) next.zip = 'Enter a valid ZIP';
    if (!/^[\d\s()+-]{7,}$/.test(form.phone.trim())) next.phone = 'Enter a valid phone';
    if (form.cardNumber.replace(/\s/g, '').length !== 16) next.cardNumber = '16 digits required';
    if (!/^\d{2}\/\d{2}$/.test(form.expiry)) next.expiry = 'Use MM/YY';
    if (!/^\d{3,4}$/.test(form.cvv)) next.cvv = '3-4 digits';
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (lines.length === 0) return;
    if (!validate()) return;

    setSubmitting(true);
    // Simulated order placement — no backend, so we generate a local order number
    setTimeout(() => {
      const orderNumber = `FH-${Math.floor(100000 + Math.random() * 900000)}`;
      clearCart();
      setSubmitting(false);
      onPlaceOrder(orderNumber);
    }, 700);
  };

  if (lines.length === 0) {
    return (
      <div className="max-w-xl mx-auto px-4 py-20 text-center">
        <p className="font-display text-xl text-ink">Your cart is empty</p>
        <p className="text-ink/50 text-sm mt-1 mb-6">
          Add something delicious before checking out.
        </p>
        <button onClick={onBack} className="text-ember font-medium">
          Back to restaurants
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-5xl mx-auto px-4 py-8">
      <button
        onClick={onBack}
        className="flex items-center gap-1.5 text-sm text-ink/60 hover:text-ink mb-6"
      >
        <ArrowLeft className="h-4 w-4" />
        Back
      </button>

      <h1 className="font-display text-3xl font-semibold text-ink mb-8">Checkout</h1>

      <div className="grid grid-cols-1 lg:grid-cols-5 gap-10">
        <form onSubmit={handleSubmit} className="lg:col-span-3 space-y-8">
          <section>
            <h2 className="font-semibold text-ink mb-4">Delivery details</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <Field label="Full name" error={errors.name} className="sm:col-span-2">
                <input
                  value={form.name}
                  onChange={(e) => setField('name', e.target.value)}
                  className="input"
                  placeholder="Jordan Lee"
                />
              </Field>
              <Field label="Street address" error={errors.address} className="sm:col-span-2">
                <input
                  value={form.address}
                  onChange={(e) => setField('address', e.target.value)}
                  className="input"
                  placeholder="123 Market Street, Apt 4"
                />
              </Field>
              <Field label="City" error={errors.city}>
                <input
                  value={form.city}
                  onChange={(e) => setField('city', e.target.value)}
                  className="input"
                  placeholder="San Francisco"
                />
              </Field>
              <Field label="ZIP code" error={errors.zip}>
                <input
                  value={form.zip}
                  onChange={(e) => setField('zip', e.target.value)}
                  className="input"
                  placeholder="94103"
                />
              </Field>
              <Field label="Phone number" error={errors.phone} className="sm:col-span-2">
                <input
                  value={form.phone}
                  onChange={(e) => setField('phone', e.target.value)}
                  className="input"
                  placeholder="(555) 123-4567"
                />
              </Field>
            </div>
          </section>

          <section>
            <h2 className="font-semibold text-ink mb-4">Payment</h2>
            <p className="text-xs text-ink/45 mb-4">
              Demo checkout — no real payment is processed.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <Field label="Card number" error={errors.cardNumber} className="sm:col-span-2">
                <input
                  value={form.cardNumber}
                  onChange={(e) => setField('cardNumber', formatCardNumber(e.target.value))}
                  className="input font-mono"
                  placeholder="4242 4242 4242 4242"
                  inputMode="numeric"
                />
              </Field>
              <Field label="Expiry" error={errors.expiry}>
                <input
                  value={form.expiry}
                  onChange={(e) => setField('expiry', formatExpiry(e.target.value))}
                  className="input font-mono"
                  placeholder="MM/YY"
                  inputMode="numeric"
                />
              </Field>
              <Field label="CVV" error={errors.cvv}>
                <input
                  value={form.cvv}
                  onChange={(e) => setField('cvv', e.target.value.replace(/\D/g, '').slice(0, 4))}
                  className="input font-mono"
                  placeholder="123"
                  inputMode="numeric"
                />
              </Field>
            </div>
          </section>

          <button
            type="submit"
            disabled={submitting}
            className="w-full bg-ember hover:bg-ember-dark disabled:opacity-60 text-white font-medium py-3.5 rounded-full transition-colors"
          >
            {submitting ? 'Placing order…' : `Place order · $${total.toFixed(2)}`}
          </button>
        </form>

        <aside className="lg:col-span-2">
          <div className="bg-white border border-line rounded-2xl p-5 sticky top-24">
            <p className="text-xs text-ink/50">Order from</p>
            <p className="font-display text-lg font-semibold text-ink mb-4">
              {restaurantName}
            </p>
            <div className="space-y-2 mb-4">
              {lines.map((line) => (
                <div key={line.item.id} className="flex justify-between text-sm">
                  <span className="text-ink/70">
                    {line.quantity}× {line.item.name}
                  </span>
                  <span className="font-mono text-ink">
                    ${(line.item.price * line.quantity).toFixed(2)}
                  </span>
                </div>
              ))}
            </div>
            <div className="receipt-edge" />
            <div className="border-t border-dashed border-line pt-3 space-y-1.5">
              <div className="flex justify-between text-sm text-ink/60">
                <span>Subtotal</span>
                <span className="font-mono">${subtotal.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-sm text-ink/60">
                <span>Delivery fee</span>
                <span className="font-mono">${DELIVERY_FEE.toFixed(2)}</span>
              </div>
              <div className="flex justify-between font-semibold text-ink pt-1">
                <span>Total</span>
                <span className="font-mono">${total.toFixed(2)}</span>
              </div>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}

function Field({
  label,
  error,
  className,
  children,
}: {
  label: string;
  error?: string;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <label className={`block ${className ?? ''}`}>
      <span className="text-xs font-medium text-ink/60 mb-1 block">{label}</span>
      {children}
      {error && <span className="text-xs text-ember mt-1 block">{error}</span>}
    </label>
  );
}
