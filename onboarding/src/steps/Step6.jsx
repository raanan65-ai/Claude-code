import { GENDER_PREFS, DISTANCE_OPTIONS } from '../constants'

export default function Step6({ state, dispatch, errors }) {
  return (
    <div className="space-y-7">
      {/* Gender preference */}
      <div>
        <p className="text-sm font-semibold text-warm-dark mb-3">
          I'm open to meeting friends who are…{' '}
          <span className="text-warm-muted font-normal text-xs">(pick all that apply)</span>
        </p>
        <div className="flex flex-wrap gap-2">
          {GENDER_PREFS.map(opt => {
            const isSel = state.genderPreference.includes(opt.id)
            return (
              <button
                key={opt.id}
                type="button"
                onClick={() => dispatch({ type: 'TOGGLE', field: 'genderPreference', value: opt.id })}
                className={`chip ${isSel ? 'chip-selected pop-select' : ''}`}
              >
                {opt.label}
              </button>
            )
          })}
        </div>
      </div>

      {/* Distance */}
      <div>
        <p className="text-sm font-semibold text-warm-dark mb-3">
          Distance comfort zone
        </p>
        <div className="grid grid-cols-2 gap-2.5">
          {DISTANCE_OPTIONS.map(opt => {
            const isSel = state.distanceComfort === opt.id
            return (
              <button
                key={opt.id}
                type="button"
                onClick={() => dispatch({ type: 'SET', field: 'distanceComfort', value: opt.id })}
                className={`flex items-center gap-2.5 px-4 py-3.5 rounded-2xl border-2 text-sm font-medium
                           transition-all duration-200 text-left
                           ${isSel
                             ? 'border-terracotta bg-terracotta-light text-terracotta-dark pop-select'
                             : 'border-warm-border bg-white text-warm-mid hover:border-terracotta-light hover:-translate-y-0.5'
                           }`}
              >
                {isSel && <span className="text-terracotta font-bold">✓</span>}
                <span>{opt.label}</span>
              </button>
            )
          })}
        </div>
      </div>

      {/* Additional info */}
      <div>
        <label className="block text-sm font-semibold text-warm-dark mb-1.5">
          Anything else?{' '}
          <span className="text-warm-muted font-normal text-xs">(optional)</span>
        </label>
        <textarea
          rows={3}
          placeholder="e.g. I have a dog, I work shift hours, I'm new to the city…"
          value={state.additionalInfo}
          onChange={e => dispatch({ type: 'SET', field: 'additionalInfo', value: e.target.value })}
          className="warm-input resize-none"
          maxLength={200}
        />
      </div>

      {/* Encouragement nudge */}
      <div className="bg-terracotta-light rounded-2xl p-4 flex items-start gap-3">
        <span className="text-2xl">🎉</span>
        <div>
          <p className="text-sm font-semibold text-terracotta-dark">Almost there!</p>
          <p className="text-xs text-warm-mid mt-0.5">
            Hit <em>See My Profile</em> to review everything before we start finding your people.
          </p>
        </div>
      </div>
    </div>
  )
}
