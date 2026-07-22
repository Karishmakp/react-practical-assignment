import { FiHeart, FiShoppingCart } from 'react-icons/fi'
import Button from '../Button/Button'

export default function ProductCard({ product, onAddToCart }) {
  return (
    <article className="group overflow-hidden rounded-[28px] border border-slate-200 bg-white shadow-soft transition duration-300 hover:-translate-y-1 hover:shadow-xl">
      <div className="relative isolate flex min-h-[240px] items-center justify-center overflow-hidden bg-slate-100 p-6">
        <img
          src={product.image}
          alt={product.title}
          className="h-48 w-auto object-contain transition duration-300 group-hover:scale-105"
        />
        <span className="absolute right-4 top-4 rounded-full bg-white/90 px-3 py-1 text-xs font-semibold uppercase tracking-[0.18em] text-slate-600 shadow-sm">
          {product.category}
        </span>
      </div>

      <div className="space-y-4 p-6">
        <div className="space-y-2">
          <h2 className="line-clamp-2 text-lg font-semibold text-slate-900">{product.title}</h2>
          <div className="flex items-center gap-2 text-sm text-slate-500">
            <span className="rounded-full bg-slate-100 px-2 py-1">{product.rating.rate} ★</span>
            <span>{product.rating.count} reviews</span>
          </div>
        </div>

        <div className="flex items-center justify-between gap-4">
          <div>
            <p className="text-sm text-slate-500">Price</p>
            <p className="text-xl font-semibold text-slate-900">${product.price.toFixed(2)}</p>
          </div>
          <Button
            variant="primary"
            onClick={() => onAddToCart(product)}
            icon={<FiShoppingCart className="h-4 w-4" />}
          >
            Add to Cart
          </Button>
        </div>
      </div>
    </article>
  )
}
