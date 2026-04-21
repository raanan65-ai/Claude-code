import { STEP_META } from '../constants'

export default function StepCard({ stepIndex, animClass, children }) {
  const meta = STEP_META[stepIndex]

  return (
    <div key={animClass} className={animClass}>
      <div className="bg-white rounded-3xl shadow-card border border-warm-border overflow-hidden">
        {/* Warm header strip */}
        <div className="bg-gradient-to-r from-terracotta-light to-coral-light px-8 pt-8 pb-6">
          <div className="text-3xl mb-3">{meta.emoji}</div>
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-warm-dark leading-tight">
            {meta.title}
          </h2>
          <p className="text-warm-mid text-sm mt-1.5">{meta.subtitle}</p>
        </div>

        {/* Step content */}
        <div className="px-6 sm:px-8 py-6">
          {children}
        </div>
      </div>
    </div>
  )
}
