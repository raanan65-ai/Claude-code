import { PERSONALITY_CARDS, HANGOUT_CARDS, FREQUENCY_OPTIONS } from '../constants'

function CardGrid({ options, selected, onSelect, errors, errorKey }) {
  return (
    <div>
      <div className="grid grid-cols-3 gap-3">
        {options.map(opt => {
          const isSelected = selected === opt.id
          return (
            <button
              key={opt.id}
              type="button"
              onClick={() => onSelect(opt.id)}
              className={`card-option min-h-[100px] ${isSelected ? 'card-selected pop-select' : ''}`}
            >
              <div className={`card-check`} />
              <span className="text-3xl">{opt.emoji}</span>
              <span className={`font-semibold text-sm ${isSelected ? 'text-white' : 'text-warm-dark'}`}>
                {opt.label}
              </span>
              <span className={`text-xs text-center leading-tight ${isSelected ? 'text-white/80' : 'text-warm-muted'}`}>
                {opt.desc}
              </span>
            </button>
          )
        })}
      </div>
      {errors[errorKey] && (
        <p className="text-coral text-xs mt-2 flex items-center gap-1">
          <span>⚠️</span> {errors[errorKey]}
        </p>
      )}
    </div>
  )
}

export default function Step2({ state, dispatch, errors }) {
  return (
    <div className="space-y-8">
      {/* Personality */}
      <div>
        <p className="text-sm font-semibold text-warm-dark mb-3">
          I'm more of a… <span className="text-coral">*</span>
        </p>
        <CardGrid
          options={PERSONALITY_CARDS}
          selected={state.introExtrovert}
          onSelect={v => dispatch({ type: 'SET', field: 'introExtrovert', value: v })}
          errors={errors}
          errorKey="introExtrovert"
        />
      </div>

      {/* Hangout style */}
      <div>
        <p className="text-sm font-semibold text-warm-dark mb-3">
          I prefer to… <span className="text-coral">*</span>
        </p>
        <CardGrid
          options={HANGOUT_CARDS}
          selected={state.hangoutStyle}
          onSelect={v => dispatch({ type: 'SET', field: 'hangoutStyle', value: v })}
          errors={errors}
          errorKey="hangoutStyle"
        />
      </div>

      {/* Frequency */}
      <div>
        <p className="text-sm font-semibold text-warm-dark mb-3">
          How often are you looking to meet up? <span className="text-coral">*</span>
        </p>
        <div className="flex flex-wrap gap-2">
          {FREQUENCY_OPTIONS.map(opt => (
            <button
              key={opt.id}
              type="button"
              onClick={() => dispatch({ type: 'SET', field: 'meetupFrequency', value: opt.id })}
              className={`chip ${state.meetupFrequency === opt.id ? 'chip-selected pop-select' : ''}`}
            >
              {opt.label}
            </button>
          ))}
        </div>
        {errors.meetupFrequency && (
          <p className="text-coral text-xs mt-2 flex items-center gap-1">
            <span>⚠️</span> {errors.meetupFrequency}
          </p>
        )}
      </div>
    </div>
  )
}
