import Button from '../Button/Button'

export default function ErrorState({ onRetry }) {
  return (
    <div className="rounded-[28px] border border-rose-200 bg-rose-50 p-8 text-center shadow-soft">
      <p className="mb-4 text-lg font-semibold text-rose-700">Something went wrong</p>
      <p className="mb-6 text-sm text-rose-600">We couldn't load your products. Please try again.</p>
      <Button variant="danger" onClick={onRetry}>
        Retry
      </Button>
    </div>
  )
}
