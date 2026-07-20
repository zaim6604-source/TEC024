import { useReducer } from 'react'
import { destinations } from '../../data/destinations'
import { waLink } from '../../data/site'
import { useToast } from '../ui/Toast'

const goals = ["Bachelor's", "Master's", 'MBBS', 'Language Course', 'PhD']
const ieltsOptions = ['Not taken yet', 'Booked / preparing', 'Already have a score']

const initialState = {
  step: 0,
  goal: '',
  destination: '',
  qualification: '',
  marks: '',
  ielts: '',
  name: '',
  phone: '',
  email: '',
  city: '',
}

function reducer(state, action) {
  switch (action.type) {
    case 'set':
      return { ...state, [action.field]: action.value }
    case 'next':
      return { ...state, step: Math.min(state.step + 1, 4) }
    case 'back':
      return { ...state, step: Math.max(state.step - 1, 0) }
    case 'reset':
      return initialState
    default:
      return state
  }
}

const steps = ['Goal', 'Destination', 'Background', 'Contact', 'Review']

export default function AssessmentWizard() {
  const [state, dispatch] = useReducer(reducer, initialState)
  const { showToast } = useToast()

  const set = (field, value) => dispatch({ type: 'set', field, value })

  const stepValid = () => {
    switch (state.step) {
      case 0:
        return !!state.goal
      case 1:
        return !!state.destination
      case 2:
        return state.qualification.trim() && state.marks.trim() && state.ielts
      case 3:
        return (
          state.name.trim() &&
          /^[+\d][\d\s-]{6,}$/.test(state.phone.trim()) &&
          /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(state.email.trim()) &&
          state.city.trim()
        )
      default:
        return true
    }
  }

  const buildMessage = () =>
    [
      'Hello Travia! Here is my eligibility assessment:',
      `Goal: ${state.goal}`,
      `Preferred destination: ${state.destination}`,
      `Last qualification: ${state.qualification}`,
      `Marks / percentage: ${state.marks}`,
      `IELTS status: ${state.ielts}`,
      `Name: ${state.name}`,
      `Phone: ${state.phone}`,
      `Email: ${state.email}`,
      `City: ${state.city}`,
    ].join('\n')

  const submit = () => {
    window.open(waLink(buildMessage()), '_blank', 'noopener,noreferrer')
    showToast('Assessment sent! Our team will review and reply on WhatsApp.')
    dispatch({ type: 'reset' })
  }

  const progress = ((state.step + 1) / steps.length) * 100

  const optionButton = (selected) =>
    `w-full rounded-2xl border-2 p-4 text-left font-inter transition-all ${
      selected
        ? 'border-cta bg-cta/5 text-primary'
        : 'border-accent hover:border-secondary text-ink'
    }`

  const inputClass =
    'w-full rounded-xl border border-accent px-4 py-3 font-inter text-ink transition-colors focus-visible:ring-2 focus-visible:ring-cta'

  return (
    <div className="mx-auto max-w-2xl rounded-3xl border border-accent/50 bg-white p-6 shadow-sm md:p-10">
      {/* Step indicator */}
      <div className="mb-6">
        <div className="flex items-center justify-between font-inter text-xs font-medium text-ink/60">
          <span>
            Step {state.step + 1} of {steps.length}
          </span>
          <span className="font-semibold text-primary">{steps[state.step]}</span>
        </div>
        <div
          className="mt-2 h-2 w-full overflow-hidden rounded-full bg-accent/50"
          role="progressbar"
          aria-valuenow={Math.round(progress)}
          aria-valuemin={0}
          aria-valuemax={100}
          aria-label={`Assessment progress: step ${state.step + 1} of ${steps.length}`}
        >
          <div
            className="h-full rounded-full bg-cta transition-all duration-500"
            style={{ width: `${progress}%` }}
          />
        </div>
        <ol className="mt-4 flex flex-wrap gap-2">
          {steps.map((label, i) => (
            <li
              key={label}
              className={`flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold ${
                i === state.step
                  ? 'bg-primary text-white'
                  : i < state.step
                    ? 'bg-secondary/20 text-primary'
                    : 'bg-bg text-ink/50'
              }`}
            >
              {i < state.step && <i className="fa-solid fa-check text-[10px]" aria-hidden="true" />}
              {label}
            </li>
          ))}
        </ol>
      </div>

      {/* Steps */}
      <div className="min-h-[280px]">
        {state.step === 0 && (
          <fieldset>
            <legend className="mb-4 font-jakarta text-xl font-extrabold text-primary">
              What is your study goal?
            </legend>
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              {goals.map((g) => (
                <button key={g} type="button" onClick={() => set('goal', g)} className={optionButton(state.goal === g)}>
                  <span className="font-semibold">{g}</span>
                </button>
              ))}
            </div>
          </fieldset>
        )}

        {state.step === 1 && (
          <fieldset>
            <legend className="mb-4 font-jakarta text-xl font-extrabold text-primary">
              Where would you like to study?
            </legend>
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              {destinations.map((d) => (
                <button
                  key={d.slug}
                  type="button"
                  onClick={() => set('destination', d.name)}
                  className={optionButton(state.destination === d.name)}
                >
                  <span className="font-semibold">
                    <span aria-hidden="true">{d.flag}</span> {d.name}
                  </span>
                </button>
              ))}
            </div>
          </fieldset>
        )}

        {state.step === 2 && (
          <fieldset className="space-y-5">
            <legend className="mb-1 font-jakarta text-xl font-extrabold text-primary">
              Your academic background
            </legend>
            <div>
              <label htmlFor="qualification" className="mb-1.5 block font-inter text-sm font-medium text-ink">
                Last qualification
              </label>
              <input
                id="qualification"
                value={state.qualification}
                onChange={(e) => set('qualification', e.target.value)}
                placeholder="e.g. FSc Pre-Medical, A-Levels, BSc"
                className={inputClass}
              />
            </div>
            <div>
              <label htmlFor="marks" className="mb-1.5 block font-inter text-sm font-medium text-ink">
                Marks / percentage
              </label>
              <input
                id="marks"
                value={state.marks}
                onChange={(e) => set('marks', e.target.value)}
                placeholder="e.g. 78% or 3.4 CGPA"
                className={inputClass}
              />
            </div>
            <div>
              <span className="mb-1.5 block font-inter text-sm font-medium text-ink">IELTS status</span>
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                {ieltsOptions.map((o) => (
                  <button key={o} type="button" onClick={() => set('ielts', o)} className={optionButton(state.ielts === o)}>
                    <span className="text-sm font-semibold">{o}</span>
                  </button>
                ))}
              </div>
            </div>
          </fieldset>
        )}

        {state.step === 3 && (
          <fieldset className="space-y-5">
            <legend className="mb-1 font-jakarta text-xl font-extrabold text-primary">
              How can we reach you?
            </legend>
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              <div>
                <label htmlFor="w-name" className="mb-1.5 block font-inter text-sm font-medium text-ink">Name</label>
                <input id="w-name" value={state.name} onChange={(e) => set('name', e.target.value)} className={inputClass} placeholder="Full name" />
              </div>
              <div>
                <label htmlFor="w-phone" className="mb-1.5 block font-inter text-sm font-medium text-ink">Phone</label>
                <input id="w-phone" value={state.phone} onChange={(e) => set('phone', e.target.value)} className={inputClass} placeholder="+92 3XX XXXXXXX" />
              </div>
              <div>
                <label htmlFor="w-email" className="mb-1.5 block font-inter text-sm font-medium text-ink">Email</label>
                <input id="w-email" type="email" value={state.email} onChange={(e) => set('email', e.target.value)} className={inputClass} placeholder="you@example.com" />
              </div>
              <div>
                <label htmlFor="w-city" className="mb-1.5 block font-inter text-sm font-medium text-ink">City</label>
                <input id="w-city" value={state.city} onChange={(e) => set('city', e.target.value)} className={inputClass} placeholder="e.g. Rawalpindi" />
              </div>
            </div>
          </fieldset>
        )}

        {state.step === 4 && (
          <div>
            <h3 className="mb-4 font-jakarta text-xl font-extrabold text-primary">Review your details</h3>
            <dl className="divide-y divide-accent/60 rounded-2xl border border-accent/60">
              {[
                ['Goal', state.goal],
                ['Destination', state.destination],
                ['Qualification', state.qualification],
                ['Marks', state.marks],
                ['IELTS', state.ielts],
                ['Name', state.name],
                ['Phone', state.phone],
                ['Email', state.email],
                ['City', state.city],
              ].map(([k, v]) => (
                <div key={k} className="flex justify-between gap-4 px-4 py-3">
                  <dt className="font-inter text-sm font-medium text-ink/60">{k}</dt>
                  <dd className="text-right font-inter text-sm font-semibold text-ink">{v || '—'}</dd>
                </div>
              ))}
            </dl>
          </div>
        )}
      </div>

      {/* Controls */}
      <div className="mt-8 flex items-center justify-between gap-4">
        <button
          type="button"
          onClick={() => dispatch({ type: 'back' })}
          disabled={state.step === 0}
          className="inline-flex min-h-[44px] items-center gap-2 rounded-full border-2 border-primary px-6 py-2.5 font-jakarta font-semibold text-primary transition-all hover:bg-primary hover:text-white disabled:cursor-not-allowed disabled:opacity-40"
        >
          <i className="fa-solid fa-arrow-left text-sm" aria-hidden="true" />
          Back
        </button>

        {state.step < 4 ? (
          <button
            type="button"
            onClick={() => dispatch({ type: 'next' })}
            disabled={!stepValid()}
            className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-cta px-8 py-2.5 font-jakarta font-semibold text-white transition-all hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-40"
          >
            Next
            <i className="fa-solid fa-arrow-right text-sm" aria-hidden="true" />
          </button>
        ) : (
          <button
            type="button"
            onClick={submit}
            className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-cta px-8 py-2.5 font-jakarta font-semibold text-white transition-all hover:brightness-110"
          >
            <i className="fa-brands fa-whatsapp text-lg" aria-hidden="true" />
            Submit on WhatsApp
          </button>
        )}
      </div>
    </div>
  )
}
