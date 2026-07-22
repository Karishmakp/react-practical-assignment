import { FiShoppingCart } from 'react-icons/fi'
import SearchBar from '../SearchBar/SearchBar'

export default function NavbarMobile({ searchValue, onSearch, cartCount }) {
  return (
    <section className="bg-white/95 border-b border-slate-200 px-4 py-4 shadow-sm sm:hidden">
      <div className="flex items-center justify-between gap-3">
        <div>
          <p className="text-xs uppercase tracking-[0.3em] text-slate-500">Pulse Shop</p>
          <p className="text-base font-semibold text-slate-900">Save more. Shop better.</p>
        </div>
        <div className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-brand-50 px-3 py-2 text-sm font-semibold text-brand-700">
          <FiShoppingCart className="h-4 w-4" />
          {cartCount}
        </div>
      </div>
      <div className="mt-4">
        <SearchBar value={searchValue} onChange={onSearch} placeholder="Search for products, brands and more" />
      </div>
    </section>
  )
}
