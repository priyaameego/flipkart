import React from 'react';
import { Heart, ShoppingBag, Info, X } from 'lucide-react';

export interface ToastMessage {
  id: string;
  type: 'cart' | 'wishlist' | 'info';
  title: string;
  description?: string;
}

interface ToastProps {
  toasts: ToastMessage[];
  onDismiss: (id: string) => void;
}

export const Toast: React.FC<ToastProps> = ({ toasts, onDismiss }) => {
  if (toasts.length === 0) return null;

  return (
    <div className="fixed bottom-16 sm:bottom-6 right-4 z-50 flex flex-col gap-2 max-w-sm w-full pointer-events-none">
      {toasts.map((toast) => (
        <div
          key={toast.id}
          className="pointer-events-auto bg-gray-900 text-white p-3.5 rounded-sm shadow-xl border border-gray-700 flex items-start justify-between gap-3 animate-slideUp"
        >
          <div className="flex items-start gap-2.5">
            {toast.type === 'cart' && (
              <div className="p-1 rounded bg-[#ff9f00] text-gray-950 flex-shrink-0">
                <ShoppingBag className="w-4 h-4" />
              </div>
            )}
            {toast.type === 'wishlist' && (
              <div className="p-1 rounded bg-rose-500 text-white flex-shrink-0">
                <Heart className="w-4 h-4 fill-white" />
              </div>
            )}
            {toast.type === 'info' && (
              <div className="p-1 rounded bg-blue-500 text-white flex-shrink-0">
                <Info className="w-4 h-4" />
              </div>
            )}

            <div>
              <p className="text-xs font-bold text-white">{toast.title}</p>
              {toast.description && (
                <p className="text-[11px] text-gray-300 mt-0.5">{toast.description}</p>
              )}
            </div>
          </div>

          <button
            onClick={() => onDismiss(toast.id)}
            className="text-gray-400 hover:text-white p-0.5"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </div>
      ))}
    </div>
  );
};
