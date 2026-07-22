import { useEffect, useMemo, useState } from 'react'
import { FiArrowUp, FiChevronDown } from 'react-icons/fi'
import { useFetch } from '../hooks/useFetch'
import { categories } from '../constants/categories'
import Navbar from '../components/Navbar/Navbar'
import NavbarMobile from '../components/Navbar/NavbarMobile'
import ProductCard from '../components/ProductCard/ProductCard'
import Loader from '../components/Loader/Loader'
import ErrorState from '../components/ErrorState/ErrorState'
import EmptyState from '../components/EmptyState/EmptyState'
import Button from '../components/Button/Button'
import SearchBar from '../components/SearchBar/SearchBar'
import CategoryFilter from '../components/CategoryFilter/CategoryFilter'

const SORT_OPTIONS = [
  { id: 'default', label: 'Recommended' },
  { id: 'low', label: 'Price: Low to High' },
  { id: 'high', label: 'Price: High to Low' },
]

const TOP_DEPARTMENTS = categories.filter((category) => category.id !== 'all')

const FEATURE_CARDS = [
  {
    title: 'Rollbacks on top items',
    subtitle: 'Everyday low prices on essentials',
  },
  {
    title: 'Free delivery over $35',
    subtitle: 'Shop now, get it fast',
  },
  {
    title: 'Easy returns',
    subtitle: 'Hassle-free exchanges',
  },
  {
    title: 'Exclusive deals',
    subtitle: 'Handpicked for you',
  },
]

const CART_STORAGE_KEY = 'pulse-shop-cart'

export default function Home() {
  const { data: products, loading, error, refetch } = useFetch('/products')
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('all')
  const [sortOption, setSortOption] = useState('default')
  const [cart, setCart] = useState(() => {
    const stored = localStorage.getItem(CART_STORAGE_KEY)
    return stored ? JSON.parse(stored) : []
  })
  const [toastMessage, setToastMessage] = useState('')
  const [showBackToTop, setShowBackToTop] = useState(false)

  useEffect(() => {
    localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart))
  }, [cart])

  useEffect(() => {
    const handleScroll = () => setShowBackToTop(window.scrollY > 450)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const filteredProducts = useMemo(() => {
    if (!products) return []

    return products
      .filter((product) => selectedCategory === 'all' || product.category === selectedCategory)
      .filter((product) => product.title.toLowerCase().includes(searchTerm.toLowerCase()))
      .sort((a, b) => {
        if (sortOption === 'low') return a.price - b.price
        if (sortOption === 'high') return b.price - a.price
        return 0
      })
  }, [products, selectedCategory, searchTerm, sortOption])

  const productCount = filteredProducts.length

  const handleAddToCart = (product) => {
    setCart((current) => {
      const existing = current.find((item) => item.id === product.id)
      if (existing) {
        return current.map((item) =>
          item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
        )
      }
      return [...current, { ...product, quantity: 1 }]
    })
    setToastMessage(`${product.title} added to cart`)
  }

  useEffect(() => {
    if (!toastMessage) return
    const timeout = window.setTimeout(() => setToastMessage(''), 2200)
    return () => window.clearTimeout(timeout)
  }, [toastMessage])

  return (
    <main className="relative">
      <Navbar searchValue={searchTerm} onSearch={setSearchTerm} cartCount={cart.reduce((total, item) => total + item.quantity, 0)} />
      <NavbarMobile searchValue={searchTerm} onSearch={setSearchTerm} cartCount={cart.reduce((total, item) => total + item.quantity, 0)} />

      <section className="mx-auto max-w-7xl px-4 pb-16 pt-6 sm:px-6 lg:px-8">
        <div className="space-y-8">
          <div className="grid gap-8 xl:grid-cols-[0.32fr_1fr]">
            <aside className="space-y-6">
              <div className="rounded-[32px] border border-slate-200 bg-white p-6 shadow-soft">
                <h4 className="text-sm font-semibold uppercase tracking-[0.24em] text-slate-500">Department filter</h4>
                <div className="mt-5 space-y-3">
                  {TOP_DEPARTMENTS.map((department) => (
                    <button
                      key={department.id}
                      type="button"
                      onClick={() => setSelectedCategory(department.id)}
                      className={`w-full rounded-3xl border px-4 py-3 text-left text-sm font-semibold transition ${
                        selectedCategory === department.id
                          ? 'border-brand-500 bg-brand-50 text-brand-700 shadow-sm'
                          : 'border-slate-200 bg-slate-50 text-slate-700 hover:border-brand-300 hover:bg-brand-50'
                      }`}
                    >
                      {department.label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="rounded-[32px] border border-slate-200 bg-white p-6 shadow-soft">
                <h4 className="text-sm font-semibold uppercase tracking-[0.24em] text-slate-500">Shopping summary</h4>
                <div className="mt-4 space-y-4">
                  <div className="rounded-3xl bg-slate-50 p-4">
                    <p className="text-sm text-slate-500">Items in cart</p>
                    <p className="mt-2 text-3xl font-semibold text-slate-900">{cart.reduce((total, item) => total + item.quantity, 0)}</p>
                  </div>
                  <div className="rounded-3xl bg-brand-50 p-4 text-slate-700">
                    <p className="text-sm font-medium">Saved locally</p>
                    <p className="mt-2 text-sm leading-6 text-slate-600">
                      Your selection is preserved in local storage until you're ready to checkout.
                    </p>
                  </div>
                </div>
              </div>

              <div className="rounded-[32px] border border-slate-200 bg-white p-6 shadow-soft">
                <h4 className="text-sm font-semibold uppercase tracking-[0.24em] text-slate-500">Quick actions</h4>
                <div className="mt-5 grid gap-3">
                  <Button variant="secondary" fullWidth onClick={() => setSearchTerm('')}>
                    Reset search
                  </Button>
                  <Button variant="outline" fullWidth onClick={() => setSelectedCategory('all')}>
                    Clear filters
                  </Button>
                </div>
              </div>
            </aside>

            <div className="space-y-6">
              <div className="rounded-[32px] border border-slate-200 bg-white p-6 shadow-soft">
                <div className="flex flex-col gap-4 xl:flex-row xl:items-center xl:justify-between">
                  <div>
                    <p className="text-sm uppercase tracking-[0.24em] text-slate-500">Selected products</p>
                    <h3 className="mt-2 text-2xl font-semibold text-slate-900">Find the best products here</h3>
                  </div>
                  <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
                      <div className="relative inline-flex w-full rounded-full border border-slate-200 bg-slate-50 px-4 py-2 text-sm text-slate-700 shadow-sm sm:w-auto">
                      <select
                        value={sortOption}
                        onChange={(event) => setSortOption(event.target.value)}
                        className="appearance-none bg-transparent pr-6 outline-none"
                      >
                        {SORT_OPTIONS.map((option) => (
                          <option key={option.id} value={option.id}>
                            {option.label}
                          </option>
                        ))}
                      </select>
                      <FiChevronDown className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                    </div>
                  </div>
                </div>
              </div>

              {error ? (
                <ErrorState onRetry={refetch} />
              ) : loading ? (
                <Loader />
              ) : filteredProducts.length === 0 ? (
                <EmptyState />
              ) : (
                <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
                  {filteredProducts.map((product) => (
                    <ProductCard key={product.id} product={product} onAddToCart={handleAddToCart} />
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {toastMessage && (
        <div className="fixed bottom-6 right-6 z-50 rounded-3xl bg-slate-900 px-5 py-4 text-sm font-medium text-white shadow-xl shadow-slate-900/20">
          {toastMessage}
        </div>
      )}

      {showBackToTop && (
        <button
          type="button"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className="fixed bottom-6 left-6 z-50 inline-flex items-center gap-2 rounded-full bg-indigo-600 px-5 py-3 text-sm font-semibold text-white shadow-xl shadow-indigo-500/20 transition hover:bg-indigo-700"
        >
          <FiArrowUp className="h-4 w-4" />
          Back to top
        </button>
      )}
    </main>
  )
}
