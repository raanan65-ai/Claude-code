export default function NavigationButtons({ currentStep, totalSteps, onBack, onNext, onSkip, canSkip }) {
  const isFirst = currentStep === 0
  const isLast  = currentStep === totalSteps - 1

  return (
    <div className="flex items-center justify-between mt-8 pt-6 border-t border-warm-border">
      <button
        onClick={onBack}
        disabled={isFirst}
        className="flex items-center gap-2 px-5 py-2.5 rounded-xl font-semibold text-sm
                   text-warm-muted border-2 border-warm-border transition-all duration-200
                   hover:border-warm-mid hover:text-warm-mid
                   disabled:opacity-30 disabled:cursor-not-allowed"
      >
        ← Back
      </button>

      <div className="flex items-center gap-3">
        {canSkip && (
          <button
            onClick={onSkip}
            className="px-4 py-2.5 text-sm text-warm-muted hover:text-warm-mid transition-colors underline underline-offset-2"
          >
            Skip
          </button>
        )}
        <button
          onClick={onNext}
          className="flex items-center gap-2 px-7 py-2.5 rounded-xl font-semibold text-sm
                     bg-terracotta text-white border-2 border-terracotta
                     hover:bg-terracotta-dark hover:border-terracotta-dark
                     active:scale-95 transition-all duration-200 shadow-card"
        >
          {isLast ? 'See My Profile →' : 'Continue →'}
        </button>
      </div>
    </div>
  )
}
