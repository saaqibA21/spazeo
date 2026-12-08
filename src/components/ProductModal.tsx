import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, X } from 'lucide-react';
import { ProductItem } from '../data/spazeoData';

interface ProductModalProps {
  product: ProductItem | null;
  onClose: () => void;
}

export const ProductModal: React.FC<ProductModalProps> = ({ product, onClose }) => {
  useEffect(() => {
    if (!product) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [product, onClose]);

  if (!product) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-obsidian/75 backdrop-blur-sm p-4 sm:p-6"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-product-title"
    >
      <div
        className="relative w-full max-w-3xl bg-ivory text-ink border border-ink/15 rounded-sm overflow-hidden shadow-2xl grid grid-cols-1 md:grid-cols-12"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          className="absolute top-4 right-4 z-10 w-9 h-9 flex items-center justify-center bg-ivory/90 text-ink border border-ink/15 rounded-sm hover:bg-crimson hover:text-ivory transition-colors"
          aria-label="Close commodity details"
        >
          <X className="w-4 h-4" />
        </button>

        <div className="md:col-span-5 bg-linen h-64 md:h-auto">
          <img
            src={product.image}
            alt={product.name}
            className="w-full h-full object-cover"
          />
        </div>

        <div className="md:col-span-7 p-7 sm:p-9 flex flex-col justify-between space-y-6">
          <div>
            <h3
              id="modal-product-title"
              className="font-display text-3xl sm:text-4xl font-semibold text-ink"
            >
              {product.name}
            </h3>
            <p className="mt-1 text-xs text-slateink">{product.multilingual}</p>
            <p className="mt-4 text-sm text-ink/85 leading-relaxed">{product.summary}</p>

            <dl className="mt-6 border-t border-ink/10 divide-y divide-ink/10 text-sm">
              <div className="py-3 grid grid-cols-3 gap-3">
                <dt className="text-slateink font-medium">Trade Scope</dt>
                <dd className="col-span-2 text-ink">{product.channel}</dd>
              </div>
              <div className="py-3 grid grid-cols-3 gap-3">
                <dt className="text-slateink font-medium">Sourcing Belt</dt>
                <dd className="col-span-2 text-ink">{product.origin}</dd>
              </div>
              <div className="py-3 grid grid-cols-3 gap-3">
                <dt className="text-slateink font-medium">Export Grade</dt>
                <dd className="col-span-2 text-ink">{product.grading}</dd>
              </div>
              <div className="py-3 grid grid-cols-3 gap-3">
                <dt className="text-slateink font-medium">Packaging</dt>
                <dd className="col-span-2 text-ink">{product.packaging}</dd>
              </div>
            </dl>
          </div>

          <div className="pt-2 flex flex-wrap items-center gap-3">
            <Link
              to={`/contact?commodity=${encodeURIComponent(product.name)}`}
              className="inline-flex items-center gap-2 px-5 py-3 bg-crimson text-ivory text-xs font-semibold uppercase tracking-[0.14em] rounded-sm hover:bg-crimsondeep transition-colors"
            >
              <span>Request Export Quote</span>
              <ArrowRight className="w-3.5 h-3.5 text-gold" />
            </Link>
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-3 text-xs font-semibold uppercase tracking-[0.12em] text-slateink hover:text-ink transition-colors"
            >
              Close
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
