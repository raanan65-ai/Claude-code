export default function ProgressBar({ currentStep, totalSteps }) {
  const pct = Math.round(((currentStep + 1) / totalSteps) * 100)

  return (
    <div className="mb-8">
      <div className="flex items-center justify-between mb-2.5">
        <span className="text-xs font-semibold uppercase tracking-widest text-warm-muted">
          Step {currentStep + 1} of {totalSteps}
        </span>
        <span className="text-sm font-bold text-terracotta">{pct}%</span>
      </div>
      <div className="h-2 bg-warm-border rounded-full overflow-hidden">
        <div
          className="h-full bg-gradient-to-r from-terracotta to-coral rounded-full progress-bar-fill"
          style={{ width: `${pct}%` }}
        />
      </div>
    </div>
  )
}
