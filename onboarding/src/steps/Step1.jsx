import { useState } from 'react'
import { AGE_RANGES, GENDER_OPTIONS } from '../constants'

export default function Step1({ state, dispatch, errors }) {
  const [genderMode, setGenderMode] = useState('select')

  return (
    <div className="space-y-6">
      {/* First name */}
      <div>
        <label className="block text-sm font-semibold text-warm-dark mb-1.5">
          First name <span className="text-coral">*</span>
        </label>
        <input
          type="text"
          placeholder="What do your friends call you?"
          value={state.firstName}
          onChange={e => dispatch({ type: 'SET', field: 'firstName', value: e.target.value })}
          className={`warm-input ${errors.firstName ? 'input-error' : ''}`}
          autoFocus
        />
        {errors.firstName && (
          <p className="text-coral text-xs mt-1.5 flex items-center gap-1">
            <span>⚠️</span> {errors.firstName}
          </p>
        )}
      </div>

      {/* Age range */}
      <div>
        <label className="block text-sm font-semibold text-warm-dark mb-2">
          Age range <span className="text-coral">*</span>
        </label>
        <div className="flex flex-wrap gap-2">
          {AGE_RANGES.map(range => (
            <button
              key={range}
              type="button"
              onClick={() => dispatch({ type: 'SET', field: 'ageRange', value: range })}
              className={`chip ${state.ageRange === range ? 'chip-selected pop-select' : ''}`}
            >
              {range}
            </button>
          ))}
        </div>
        {errors.ageRange && (
          <p className="text-coral text-xs mt-1.5 flex items-center gap-1">
            <span>⚠️</span> {errors.ageRange}
          </p>
        )}
      </div>

      {/* Gender identity */}
      <div>
        <div className="flex items-center justify-between mb-2">
          <label className="text-sm font-semibold text-warm-dark">
            Gender identity <span className="text-warm-muted font-normal text-xs">(optional)</span>
          </label>
          <button
            type="button"
            onClick={() => {
              setGenderMode(m => m === 'select' ? 'text' : 'select')
              dispatch({ type: 'SET', field: 'genderIdentity', value: '' })
            }}
            className="text-xs text-terracotta underline underline-offset-2"
          >
            {genderMode === 'select' ? 'Self-describe instead' : 'Pick from list'}
          </button>
        </div>

        {genderMode === 'select' ? (
          <div className="flex flex-wrap gap-2">
            {GENDER_OPTIONS.map(g => (
              <button
                key={g}
                type="button"
                onClick={() => dispatch({ type: 'SET', field: 'genderIdentity', value: state.genderIdentity === g ? '' : g })}
                className={`chip ${state.genderIdentity === g ? 'chip-selected pop-select' : ''}`}
              >
                {g}
              </button>
            ))}
          </div>
        ) : (
          <input
            type="text"
            placeholder="Describe your gender identity"
            value={state.genderIdentity}
            onChange={e => dispatch({ type: 'SET', field: 'genderIdentity', value: e.target.value })}
            className="warm-input"
          />
        )}
      </div>

      {/* City */}
      <div>
        <label className="block text-sm font-semibold text-warm-dark mb-1.5">
          City / Neighbourhood <span className="text-warm-muted font-normal text-xs">(optional)</span>
        </label>
        <div className="relative">
          <span className="absolute left-4 top-1/2 -translate-y-1/2 text-warm-muted">📍</span>
          <input
            type="text"
            placeholder="e.g. Melbourne, Fitzroy, Brooklyn…"
            value={state.city}
            onChange={e => dispatch({ type: 'SET', field: 'city', value: e.target.value })}
            className="warm-input pl-10"
          />
        </div>
      </div>
    </div>
  )
}
