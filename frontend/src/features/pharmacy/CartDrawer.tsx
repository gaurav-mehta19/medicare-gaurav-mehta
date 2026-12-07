import { useQueryClient } from '@tanstack/react-query';
import { CircleAlert, Minus, Plus, ShoppingCart, Trash2 } from 'lucide-react';
import { useState } from 'react';
import { useNavigate } from 'react-router';
import { orderApi, queryKeys } from '@/api';
import { Badge, Button, EmptyState, Modal } from '@/components/ui';
import { useCart } from '@/context/CartContext';
import { useApiMutation } from '@/hooks/useApiMutation';
import { formatCurrency } from '@/lib/format';
import { errorMessage } from '@/lib/validation';

export const CartDrawer = ({ open, onClose }: { open: boolean; onClose: () => void }) => {
  const cart = useCart();
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const [checkoutError, setCheckoutError] = useState<string | null>(null);

  const checkout = useApiMutation(orderApi.create, {
    invalidate: [queryKeys.orders, queryKeys.medicines, queryKeys.prescriptions],
    silentError: true,
    onSuccess: () => {
      cart.clear();
      setCheckoutError(null);
      onClose();
      navigate('/orders');
    },
    onError: (error) => {
      setCheckoutError(errorMessage(error));
      void queryClient.invalidateQueries({ queryKey: queryKeys.medicines });
    },
  });

  const placeOrder = () => {
    setCheckoutError(null);
    checkout.mutate({
      prescriptionId: cart.prescriptionId ?? undefined,
      items: cart.items.map((item) => ({ medicineId: item.medicineId, quantity: item.quantity })),
    });
  };

  return (
    <Modal
      open={open}
      onClose={onClose}
      side
      title="Your cart"
      description={cart.totalItems > 0 ? `${cart.totalItems} item${cart.totalItems === 1 ? '' : 's'}` : undefined}
      footer={
        cart.items.length > 0 && (
          <div className="w-full space-y-3">
            {checkoutError && (
              <div role="alert" className="flex gap-2 rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-sm font-medium text-red-700">
                <CircleAlert className="mt-0.5 h-4 w-4 shrink-0" />
                {checkoutError}
              </div>
            )}
            <div className="flex items-center justify-between text-sm">
              <span className="text-slate-500">Total payable</span>
              <span className="text-xl font-bold text-slate-900">{formatCurrency(cart.totalAmount)}</span>
            </div>
            <Button size="lg" fullWidth loading={checkout.isPending} onClick={placeOrder}>
              Place order
            </Button>
            <p className="text-center text-xs text-slate-500">Payment is simulated. Stock is checked and reserved when you place the order.</p>
          </div>
        )
      }
    >
      {cart.items.length === 0 ? (
        <EmptyState icon={ShoppingCart} title="Your cart is empty" description="Add medicines from the pharmacy or order directly from a prescription." />
      ) : (
        <ul className="space-y-3">
          {cart.prescriptionId && (
            <li>
              <Badge tone="brand">Linked to prescription</Badge>
            </li>
          )}
          {cart.items.map((item) => (
            <li key={item.medicineId} className="rounded-xl border border-slate-200 p-3">
              <div className="flex items-start justify-between gap-3">
                <div className="min-w-0">
                  <p className="truncate font-semibold text-slate-900">{item.name}</p>
                  <p className="text-xs text-slate-500">
                    {formatCurrency(item.price)} each &middot; {item.stock} in stock
                  </p>
                </div>
                <Button variant="ghost" size="icon" aria-label={`Remove ${item.name}`} onClick={() => cart.remove(item.medicineId)} className="-mt-1 -mr-1 text-red-600 hover:bg-red-50 hover:text-red-700">
                  <Trash2 className="h-4 w-4" />
                </Button>
              </div>
              <div className="mt-2 flex items-center justify-between">
                <div className="flex items-center gap-1 rounded-lg border border-slate-200 p-0.5">
                  <Button variant="ghost" size="icon" className="h-7 w-7" aria-label="Decrease quantity" disabled={item.quantity <= 1} onClick={() => cart.setQuantity(item.medicineId, item.quantity - 1)}>
                    <Minus className="h-3.5 w-3.5" />
                  </Button>
                  <span className="w-8 text-center text-sm font-semibold">{item.quantity}</span>
                  <Button variant="ghost" size="icon" className="h-7 w-7" aria-label="Increase quantity" disabled={item.quantity >= item.stock} onClick={() => cart.setQuantity(item.medicineId, item.quantity + 1)}>
                    <Plus className="h-3.5 w-3.5" />
                  </Button>
                </div>
                <span className="font-semibold text-slate-900">{formatCurrency(item.price * item.quantity)}</span>
              </div>
              {item.quantity >= item.stock && <p className="mt-1.5 text-xs font-medium text-amber-600">Only {item.stock} left in stock</p>}
            </li>
          ))}
        </ul>
      )}
    </Modal>
  );
};
