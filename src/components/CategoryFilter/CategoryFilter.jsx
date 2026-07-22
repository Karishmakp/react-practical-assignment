import clsx from 'clsx'

export default function CategoryFilter({ categories, activeCategory, onSelect }) {
  return (
    <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-4">
      {categories.map((category) => (
        <button
          key={category.id}
          type="button"
          onClick={() => onSelect(category.id)}
          className={clsx(
            'rounded-full border px-5 py-3 text-sm font-semibold transition duration-200',
            activeCategory === category.id
              ? 'border-brand-500 bg-brand-500 text-white shadow-lg shadow-brand-200/40'
              : 'border-slate-200 bg-white text-slate-700 hover:border-brand-300 hover:bg-brand-50'
          )}
        >
          {category.label}
        </button>
      ))}
    </div>
  )
}
