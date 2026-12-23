'use client'

const TRANSIT_KEY = 'AWT-26'

import { useState, type FormEvent } from 'react'
import FormField, { FieldFrame, inputClassName, SelectField } from './components/FormField'
import PassCard from './components/PassCard'
import StrengthMeter from './components/StrengthMeter'
import { validate, type FormFaults, type TransportValues } from './validate'

type TouchedFields = Partial<Record<keyof TransportValues, boolean>>

const initialValues: TransportValues = {
  fullName: 'MD. ARAFAT HOSSEN APON',
  studentId: '23-50127-1',
  email: '23-50127-1@student.aiub.edu',
  mobile: '01707474881',
  route: '',
  pickupSlot: '',
  months: '1',
  password: '',
  confirmPassword: '',
  termsAccepted: false,
}

const routes = ['Uttara', 'Mirpur', 'Dhanmondi', 'Banasree', 'Mohammadpur']
const pickupSlots = ['7:00 AM', '8:30 AM', '10:00 AM']
const fieldOrder: (keyof TransportValues)[] = ['fullName', 'studentId', 'email', 'mobile', 'route', 'pickupSlot', 'months', 'password', 'confirmPassword', 'termsAccepted']

function routeToField(key: keyof TransportValues) {
  return {
    fullName: 'fullName', studentId: 'studentId', email: 'email', mobile: 'mobile', route: 'route',
    pickupSlot: 'pickupSlot-7:00 AM', months: 'months', password: 'password',
    confirmPassword: 'confirmPassword', termsAccepted: 'termsAccepted',
  }[key]
}

export default function TransportPage() {
  const [formValues, setFormValues] = useState<TransportValues>(initialValues)
  const [touched, setTouched] = useState<TouchedFields>({})
  const [formFaults, setFormFaults] = useState<FormFaults>({})
  const [application, setApplication] = useState<TransportValues | null>(null)
  const [passwordVisible, setPasswordVisible] = useState(false)

  const visibleFaults = Object.fromEntries(
    Object.entries(formFaults).filter(([key]) => touched[key as keyof TransportValues]),
  ) as FormFaults
  const faultCount = Object.keys(formFaults).length

  function updateField<Key extends keyof TransportValues>(key: Key, value: TransportValues[Key]) {
    const nextValues = { ...formValues, [key]: value }
    setFormValues(nextValues)
    setFormFaults(validate(nextValues))
  }

  function touchField(key: keyof TransportValues) {
    setTouched((current) => ({ ...current, [key]: true }))
    setFormFaults(validate(formValues))
  }

  function apply(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const nextFaults = validate(formValues)
    setFormFaults(nextFaults)
    setTouched(Object.fromEntries(fieldOrder.map((key) => [key, true])) as TouchedFields)

    if (Object.keys(nextFaults).length === 0) {
      setApplication(formValues)
      window.sessionStorage.setItem(TRANSIT_KEY, JSON.stringify(formValues))
    }
  }

  function applyAgain() {
    setFormValues(initialValues)
    setFormFaults(validate(initialValues))
    setTouched({})
    setApplication(null)
    window.sessionStorage.removeItem(TRANSIT_KEY)
  }

  if (application) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-slate-100 px-4 py-10">
        <PassCard values={application} onApplyAgain={applyAgain} />
      </main>
    )
  }

  return (
    <main className="flex min-h-screen items-center justify-center bg-slate-100 px-4 py-8 sm:py-12">
      <section className="w-full max-w-4xl rounded-2xl border border-slate-200 bg-white p-5 shadow-xl shadow-slate-900/10 sm:p-8" aria-labelledby="transport-heading">
        <header className="mb-7 border-b border-slate-100 pb-5">
          <p className="text-sm font-semibold tracking-wide text-blue-700">AIUB STUDENT SERVICES</p>
          <h1 id="transport-heading" className="mt-2 text-2xl font-bold tracking-tight text-slate-950 sm:text-3xl">Monthly transport pass</h1>
          <p className="mt-2 text-sm leading-6 text-slate-600">Apply for your campus route. Your details are checked as you complete each field.</p>
        </header>

        <form className="space-y-5" onSubmit={apply} noValidate>
          <div className="grid grid-cols-1 gap-x-5 gap-y-1 md:grid-cols-2">
            <FormField id="fullName" label="Full Name" type="text" autoComplete="name" value={formValues.fullName} error={visibleFaults.fullName} valid={Boolean(touched.fullName && !formFaults.fullName)} onChange={(event) => updateField('fullName', event.target.value)} onBlur={() => touchField('fullName')} />
            <FormField id="studentId" label="Student ID" type="text" placeholder="23-51234-1" value={formValues.studentId} error={visibleFaults.studentId} valid={Boolean(touched.studentId && !formFaults.studentId)} onChange={(event) => updateField('studentId', event.target.value)} onBlur={() => touchField('studentId')} />
            <FormField id="email" label="AIUB Email" type="email" autoComplete="email" value={formValues.email} error={visibleFaults.email} valid={Boolean(touched.email && !formFaults.email)} onChange={(event) => updateField('email', event.target.value)} onBlur={() => touchField('email')} />
            <FormField id="mobile" label="Mobile" type="tel" autoComplete="tel" value={formValues.mobile} error={visibleFaults.mobile} valid={Boolean(touched.mobile && !formFaults.mobile)} onChange={(event) => updateField('mobile', event.target.value)} onBlur={() => touchField('mobile')} />
            <SelectField id="route" label="Route" value={formValues.route} error={visibleFaults.route} valid={Boolean(touched.route && !formFaults.route)} onChange={(event) => updateField('route', event.target.value)} onBlur={() => touchField('route')}>
              <option value="">Choose your route</option>
              {routes.map((route) => <option key={route} value={route}>{route}</option>)}
            </SelectField>
            <fieldset className="min-w-0 pb-1">
              <legend className="mb-2 text-sm font-semibold text-slate-800">Pickup Slot</legend>
              <div className="grid grid-cols-3 gap-2">
                {pickupSlots.map((slot) => (
                  <label key={slot} className={`flex min-h-11 cursor-pointer items-center justify-center rounded-lg border px-2 text-center text-xs font-semibold transition sm:text-sm ${formValues.pickupSlot === slot ? 'border-blue-600 bg-blue-50 text-blue-800 ring-2 ring-blue-100' : 'border-slate-300 text-slate-700 hover:border-blue-300'}`}>
                    <input className="sr-only" type="radio" name="pickupSlot" value={slot} checked={formValues.pickupSlot === slot} aria-describedby="pickupSlot-feedback" onChange={(event) => updateField('pickupSlot', event.target.value)} onBlur={() => touchField('pickupSlot')} />
                    {slot}
                  </label>
                ))}
              </div>
              <p className={`mt-1 min-h-5 text-xs font-medium ${visibleFaults.pickupSlot ? 'text-rose-700' : touched.pickupSlot && !formFaults.pickupSlot ? 'text-emerald-700' : 'text-transparent'}`} id="pickupSlot-feedback" aria-live="polite">{visibleFaults.pickupSlot ?? (touched.pickupSlot && !formFaults.pickupSlot ? 'Looks good' : '\u00a0')}</p>
            </fieldset>
            <FormField id="months" label="Months" type="number" min="1" max="6" step="1" value={formValues.months} error={visibleFaults.months} valid={Boolean(touched.months && !formFaults.months)} onChange={(event) => updateField('months', event.target.value)} onBlur={() => touchField('months')} />
            <div>
              <FieldFrame id="password" label="Password" error={visibleFaults.password} valid={Boolean(touched.password && !formFaults.password)}>
                <div className="relative">
                  <input id="password" type={passwordVisible ? 'text' : 'password'} autoComplete="new-password" value={formValues.password} aria-invalid={Boolean(visibleFaults.password)} aria-describedby="password-feedback" className={`${inputClassName(visibleFaults.password, Boolean(touched.password && !formFaults.password))} pr-16`} onChange={(event) => updateField('password', event.target.value)} onBlur={() => touchField('password')} />
                  <button className="absolute inset-y-1 right-1 rounded-md px-2 text-xs font-semibold text-slate-600 hover:bg-slate-100 focus-visible:outline-2 focus-visible:outline-blue-600" type="button" aria-label={passwordVisible ? 'Hide password' : 'Show password'} aria-pressed={passwordVisible} onClick={() => setPasswordVisible((visible) => !visible)}>
                    {passwordVisible ? 'Hide' : 'Show'}
                  </button>
                </div>
              </FieldFrame>
              <StrengthMeter password={formValues.password} active={Boolean(touched.password)} />
            </div>
            <FormField id="confirmPassword" label="Confirm Password" type="password" autoComplete="new-password" value={formValues.confirmPassword} error={visibleFaults.confirmPassword} valid={Boolean(touched.confirmPassword && !formFaults.confirmPassword)} onChange={(event) => updateField('confirmPassword', event.target.value)} onBlur={() => touchField('confirmPassword')} />
            <FieldFrame id="termsAccepted" label="Transport Rules" error={visibleFaults.termsAccepted} valid={Boolean(touched.termsAccepted && !formFaults.termsAccepted)}>
              <label className={`flex min-h-11 items-center gap-3 rounded-lg border px-3 text-sm transition ${visibleFaults.termsAccepted ? 'border-rose-400 bg-rose-50' : touched.termsAccepted && !formFaults.termsAccepted ? 'border-emerald-400 bg-emerald-50' : 'border-slate-200 bg-slate-50'}`}>
                <input id="termsAccepted" className="size-4 accent-blue-700" type="checkbox" checked={formValues.termsAccepted} aria-describedby="termsAccepted-feedback" onChange={(event) => updateField('termsAccepted', event.target.checked)} onBlur={() => touchField('termsAccepted')} />
                <span>I accept the transport rules.</span>
              </label>
            </FieldFrame>
          </div>

          <div className="border-t border-slate-100 pt-4">
            {faultCount > 0 && <p className="mb-3 text-sm font-semibold text-amber-700" role="status">{faultCount}{' '}{faultCount === 1 ? 'field needs' : 'fields need'}{' '}attention.</p>}
            <button className="w-full rounded-lg bg-blue-700 px-5 py-3 font-semibold text-white shadow-sm transition hover:bg-blue-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700 disabled:cursor-not-allowed disabled:bg-slate-300 disabled:text-slate-600 disabled:shadow-none sm:w-auto sm:min-w-44" type="submit" disabled={faultCount > 0}>
              Apply for pass
            </button>
          </div>
        </form>
      </section>
    </main>
  )
}
