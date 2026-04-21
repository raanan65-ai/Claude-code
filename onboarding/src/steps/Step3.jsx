import { INTERESTS, CATEGORY_STYLES } from '../constants'

const CATEGORIES = [...new Set(INTERESTS.map(i => i.category))]

export default function Step3({ state, dispatch, errors }) {
  const selected = state.interests

  const toggle = (id) => dispatch({ type: 'TOGGLE', field: 'interests', value: id })

  return (
    <div>
      <div className="flex items-center justify-between mb-4">
        <p className="text-sm text-warm-muted">
          Pick at least <strong className="text-warm-dark">3</strong> — the more you choose, the better your matches
        </p>
        {selected.length > 0 && (
          <span className="text-xs font-bold bg-terracotta-light text-terracotta px-2.5 py-1 rounded-full">
            {selected.length} selected
          </span>
        )}
      </div>

      {errors.interests && (
        <p className="text-coral text-xs mb-4 flex items-center gap-1">
          <span>⚠️</span> {errors.interests}
        </p>
      )}

      <div className="space-y-5 max-h-[420px] overflow-y-auto pr-1">
        {CATEGORIES.map(cat => {
          const catInterests = INTERESTS.filter(i => i.category === cat)
          const style = CATEGORY_STYLES[cat] || CATEGORY_STYLES['Outdoors']

          return (
            <div key={cat}>
              <p className="text-xs font-bold uppercase tracking-widest text-warm-muted mb-2">
                {cat}
              </p>
              <div className="flex flex-wrap gap-2">
                {catInterests.map(interest => {
                  const isSel = selected.includes(interest.id)
                  return (
                    <button
                      key={interest.id}
                      type="button"
                      onClick={() => toggle(interest.id)}
                      className={`interest-tag border
                        ${isSel
                          ? `${style.selBg} text-white border-transparent pop-select`
                          : `${style.bg} ${style.text} ${style.border}`
                        }`}
                    >
                      <span>{interest.emoji}</span>
                      <span>{interest.label}</span>
                    </button>
                  )
                })}
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}
