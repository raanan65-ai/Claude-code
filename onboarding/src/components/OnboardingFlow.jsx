import { useReducer, useState } from 'react'
import { initialState, reducer } from '../state'
import ProgressBar from './ProgressBar'
import StepCard from './StepCard'
import NavigationButtons from './NavigationButtons'
import ProfileSummary from './ProfileSummary'
import Step1 from '../steps/Step1'
import Step2 from '../steps/Step2'
import Step3 from '../steps/Step3'
import Step4 from '../steps/Step4'
import Step5 from '../steps/Step5'
import Step6 from '../steps/Step6'

const STEPS = [Step1, Step2, Step3, Step4, Step5, Step6]
const TOTAL = STEPS.length

// Steps where "Skip" is allowed (0-indexed)
const SKIPPABLE = new Set([4, 5])

function validate(stepIndex, state) {
  const errs = {}
  if (stepIndex === 0) {
    if (!state.firstName.trim())       errs.firstName  = 'Please tell us your name'
    if (!state.ageRange)               errs.ageRange   = 'Pick an age range to continue'
  }
  if (stepIndex === 1) {
    if (!state.introExtrovert)  errs.introExtrovert  = 'Pick your personality type'
    if (!state.hangoutStyle)    errs.hangoutStyle    = 'How do you prefer to hang out?'
    if (!state.meetupFrequency) errs.meetupFrequency = 'How often are you looking to meet up?'
  }
  if (stepIndex === 2) {
    if (state.interests.length < 3) errs.interests = 'Pick at least 3 interests'
  }
  if (stepIndex === 3) {
    if (state.activities.length < 3) errs.activities = 'Pick at least 3 activities'
  }
  return errs
}

export default function OnboardingFlow() {
  const [state, dispatch] = useReducer(reducer, initialState)
  const [step, setStep]           = useState(0)
  const [animKey, setAnimKey]     = useState(0)
  const [animDir, setAnimDir]     = useState('step-enter-forward')
  const [errors, setErrors]       = useState({})
  const [showSummary, setShowSummary] = useState(false)
  const [submitted, setSubmitted] = useState(false)

  const CurrentStep = STEPS[step]

  const goNext = () => {
    const errs = validate(step, state)
    if (Object.keys(errs).length) { setErrors(errs); return }
    setErrors({})
    if (step === TOTAL - 1) { setShowSummary(true); return }
    setAnimDir('step-enter-forward')
    setAnimKey(k => k + 1)
    setStep(s => s + 1)
  }

  const goBack = () => {
    setErrors({})
    if (showSummary) { setShowSummary(false); return }
    if (step === 0) return
    setAnimDir('step-enter-back')
    setAnimKey(k => k + 1)
    setStep(s => s - 1)
  }

  const skip = () => {
    setErrors({})
    if (step === TOTAL - 1) { setShowSummary(true); return }
    setAnimDir('step-enter-forward')
    setAnimKey(k => k + 1)
    setStep(s => s + 1)
  }

  const handleSubmit = (profile) => {
    setSubmitted(true)
  }

  if (submitted) {
    return (
      <div className="min-h-screen bg-cream flex items-center justify-center px-4">
        <div className="text-center max-w-sm animate-fade-up">
          <div className="text-7xl mb-6">🤝</div>
          <h1 className="font-display text-3xl font-bold text-warm-dark mb-3">
            You're all set!
          </h1>
          <p className="text-warm-muted mb-6">
            Your profile has been submitted. Check the browser console for the full JSON output.
          </p>
          <button
            onClick={() => { setSubmitted(false); setShowSummary(false); setStep(0); setAnimDir('step-enter-forward'); setAnimKey(k => k + 1); }}
            className="chip border-terracotta text-terracotta hover:bg-terracotta-light"
          >
            ↩ Start over
          </button>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-cream">
      {/* Background decoration */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-32 -right-32 w-96 h-96 rounded-full bg-terracotta-light opacity-40 blur-3xl" />
        <div className="absolute -bottom-32 -left-32 w-96 h-96 rounded-full bg-coral-light opacity-30 blur-3xl" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-72 h-72 rounded-full bg-amber-light opacity-20 blur-3xl" />
      </div>

      <div className="relative z-10 max-w-lg mx-auto px-4 py-8 sm:py-12">
        {/* Logo */}
        <div className="flex items-center justify-center gap-2 mb-8">
          <span className="text-2xl">🤝</span>
          <span className="font-display text-xl font-bold text-warm-dark">Friendr</span>
        </div>

        {showSummary ? (
          <>
            <ProfileSummary data={state} onSubmit={handleSubmit} />
            <div className="mt-6 flex justify-center">
              <button
                onClick={goBack}
                className="text-sm text-warm-muted hover:text-warm-mid underline underline-offset-2"
              >
                ← Go back and edit
              </button>
            </div>
          </>
        ) : (
          <>
            <ProgressBar currentStep={step} totalSteps={TOTAL} />

            <div key={animKey} className={animDir}>
              <StepCard stepIndex={step} animClass="">
                <CurrentStep state={state} dispatch={dispatch} errors={errors} />
              </StepCard>
            </div>

            <NavigationButtons
              currentStep={step}
              totalSteps={TOTAL}
              onBack={goBack}
              onNext={goNext}
              onSkip={skip}
              canSkip={SKIPPABLE.has(step)}
            />
          </>
        )}
      </div>
    </div>
  )
}
