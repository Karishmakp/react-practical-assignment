import { FiShoppingCart, FiChevronUp } from 'react-icons/fi'
import SearchBar from '../SearchBar/SearchBar'

export default function Navbar({ searchValue, onSearch, cartCount }) {
  return (
    <header className="sticky top-0 z-40 border-b border-slate-200 bg-white/95 shadow-sm backdrop-blur-xl">
      <div className="mx-auto flex w-full max-w-7xl items-center gap-4 px-4 py-4 sm:px-6">
        <div className="flex items-center gap-3">
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-brand-500 text-white shadow-lg shadow-brand-200/30">
            <span className="text-lg font-bold">P</span>
          </div>
          <div>
            <p className="text-xs uppercase tracking-[0.3em] text-slate-500">Pulse Shop</p>
            <p className="text-sm font-semibold text-slate-900">Save more. Shop better.</p>
          </div>
        </div>

        <div className="hidden flex-1 items-center justify-center md:flex">
          <div className="w-full max-w-2xl">
            <SearchBar value={searchValue} onChange={onSearch} placeholder="Search for products, brands and more" />
          </div>
        </div>

        <div className="ml-auto flex items-center gap-3">
          <button className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-slate-800 shadow-sm transition hover:bg-slate-50">
            <FiShoppingCart className="h-5 w-5 text-brand-500" />
            <span>{cartCount} items</span>
          </button>
        </div>
      </div>
    </header>
  )
}
