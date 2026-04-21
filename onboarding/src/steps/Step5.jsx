import { IMPORTANT_FACTORS } from '../constants'

const MAX_BIO = 300

export default function Step5({ state, dispatch, errors }) {
  const bioLen  = state.bio.length
  const bioNear = bioLen > MAX_BIO * 0.85

  return (
    <div className="space-y-7">
      {/* What matters */}
      <div>
        <p className="text-sm font-semibold text-warm-dark mb-3">
          What's most important to you in a new friendship?{' '}
          <span className="text-warm-muted font-normal text-xs">(pick all that apply)</span>
        </p>
        <div className="flex flex-wrap gap-2">
          {IMPORTANT_FACTORS.map(f => {
            const isSel = state.importantFactors.includes(f.id)
            return (
              <button
                key={f.id}
                type="button"
                onClick={() => dispatch({ type: 'TOGGLE', field: 'importantFactors', value: f.id })}
                className={`chip ${isSel ? 'chip-selected pop-select' : ''}`}
              >
                {f.label}
              </button>
            )
          })}
        </div>
      </div>

      {/* Verified badge */}
      <div>
        <p className="text-sm font-semibold text-warm-dark mb-1">
          Would you like a verified profile badge?
        </p>
        <p className="text-xs text-warm-muted mb-3">
          Verification means we've confirmed your profile photo is really you — it helps others feel safer saying hello 🔐
        </p>
        <div className="flex gap-3">
          {[
            { id: 'yes',         label: '✅ Yes, verify me', desc: 'Takes ~2 min' },
            { id: 'maybe-later', label: '⏳ Maybe later',    desc: 'Can do anytime' },
          ].map(opt => {
            const isSel = state.verifiedBadge === opt.id
            return (
              <button
                key={opt.id}
                type="button"
                onClick={() => dispatch({ type: 'SET', field: 'verifiedBadge', value: opt.id })}
                className={`flex-1 flex flex-col items-center gap-1 py-4 rounded-2xl border-2 transition-all duration-200
                  ${isSel
                    ? 'border-terracotta bg-terracotta-light text-terracotta pop-select'
                    : 'border-warm-border bg-white text-warm-mid hover:border-terracotta-light'
                  }`}
              >
                <span className="font-semibold text-sm">{opt.label}</span>
                <span className={`text-xs ${isSel ? 'text-terracotta-dark' : 'text-warm-muted'}`}>{opt.desc}</span>
              </button>
            )
          })}
        </div>
      </div>

      {/* Bio */}
      <div>
        <div className="flex items-center justify-between mb-1.5">
          <label className="text-sm font-semibold text-warm-dark">
            About you <span className="text-warm-muted font-normal text-xs">(optional)</span>
          </label>
          <span className={`text-xs font-medium ${bioNear ? (bioLen >= MAX_BIO ? 'text-coral' : 'text-amber') : 'text-warm-muted'}`}>
            {bioLen}/{MAX_BIO}
          </span>
        </div>
        <textarea
          rows={4}
          maxLength={MAX_BIO}
          placeholder="Describe yourself in 2–3 sentences — what would a new friend love to know about you?"
          value={state.bio}
          onChange={e => dispatch({ type: 'SET', field: 'bio', value: e.target.value })}
          className="warm-input resize-none leading-relaxed"
        />
        <div className="mt-1.5 h-1 bg-warm-border rounded-full overflow-hidden">
          <div
            className={`h-full rounded-full transition-all duration-200 ${bioLen >= MAX_BIO ? 'bg-coral' : bioNear ? 'bg-amber' : 'bg-terracotta'}`}
            style={{ width: `${(bioLen / MAX_BIO) * 100}%` }}
          />
        </div>
      </div>
    </div>
  )
}
