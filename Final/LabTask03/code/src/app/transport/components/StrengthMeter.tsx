type StrengthMeterProps = {
  password: string
  active: boolean
}

const strengthClasses = {
  weak: { bar: 'w-1/3 bg-rose-500', text: 'text-rose-700', label: 'Weak' },
  medium: { bar: 'w-2/3 bg-amber-400', text: 'text-amber-700', label: 'Medium' },
  strong: { bar: 'w-full bg-emerald-500', text: 'text-emerald-700', label: 'Strong' },
} as const

export default function StrengthMeter({ password, active }: StrengthMeterProps) {
  if (!active || !password) return null

  const hasLength = password.length >= 8
  const hasUppercase = /[A-Z]/.test(password)
  const hasDigit = /\d/.test(password)
  const strength = hasLength && hasUppercase && hasDigit
    ? strengthClasses.strong
    : hasLength && (hasUppercase || hasDigit)
      ? strengthClasses.medium
      : strengthClasses.weak

  return (
    <div className="mt-1.5" aria-live="polite">
      <div className="h-1.5 overflow-hidden rounded-full bg-slate-200">
        <div className={`h-full rounded-full transition-all duration-200 ${strength.bar}`} />
      </div>
      <p className={`mt-1 text-xs font-semibold ${strength.text}`}>{strength.label} password</p>
    </div>
  )
}
