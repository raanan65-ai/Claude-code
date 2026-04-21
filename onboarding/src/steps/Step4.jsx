import { ACTIVITIES } from '../constants'

export default function Step4({ state, dispatch, errors }) {
  const selected = state.activities
  const toggle = (id) => dispatch({ type: 'TOGGLE', field: 'activities', value: id })

  return (
    <div>
      <div className="flex items-center justify-between mb-4">
        <p className="text-sm text-warm-muted">
          Pick at least <strong className="text-warm-dark">3</strong> you'd genuinely say yes to
        </p>
        {selected.length > 0 && (
          <span className="text-xs font-bold bg-amber-light text-amber px-2.5 py-1 rounded-full">
            {selected.length} picked
          </span>
        )}
      </div>

      {errors.activities && (
        <p className="text-coral text-xs mb-3 flex items-center gap-1">
          <span>⚠️</span> {errors.activities}
        </p>
      )}

      <div className="grid grid-cols-3 sm:grid-cols-4 gap-3">
        {ACTIVITIES.map(act => {
          const isSel = selected.includes(act.id)
          return (
            <button
              key={act.id}
              type="button"
              onClick={() => toggle(act.id)}
              className={`activity-card ${isSel ? 'activity-selected pop-select' : ''}`}
            >
              {isSel && (
                <div className="absolute top-2 right-2 w-4 h-4 rounded-full bg-white flex items-center justify-center">
                  <span className="text-amber text-[10px] font-bold">✓</span>
                </div>
              )}
              <span className="text-3xl">{act.emoji}</span>
              <span className={`text-xs font-semibold text-center leading-tight ${isSel ? 'text-white' : 'text-warm-dark'}`}>
                {act.label}
              </span>
            </button>
          )
        })}
      </div>
    </div>
  )
}
