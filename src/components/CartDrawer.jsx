export default function CartDrawer({ open, onClose }) {
  if (!open) return null;

  return (
    <div className="fixed inset-0 z-[80]">
      <button
        type="button"
        className="absolute inset-0 bg-black/40"
        onClick={onClose}
        aria-label="Close cart"
      />
      <aside className="absolute right-0 top-0 flex h-full w-full max-w-md flex-col bg-white shadow-2xl">
        <div className="flex items-center justify-between border-b border-blur-border px-6 py-5">
          <h2 className="font-display text-lg uppercase tracking-wide">Your Cart</h2>
          <button
            type="button"
            onClick={onClose}
            className="text-[11px] font-medium uppercase tracking-widest hover:opacity-60"
          >
            Close
          </button>
        </div>
        <div className="flex flex-1 flex-col items-center justify-center px-6 text-center">
          <p className="font-display text-xl uppercase tracking-wide text-blur-black">
            Your cart is empty
          </p>
          <p className="mt-2 text-sm text-blur-muted">Browse products to add items</p>
          <a href="#owners-club" className="btn-primary mt-8" onClick={onClose}>
            Browse Products
          </a>
        </div>
      </aside>
    </div>
  );
}
