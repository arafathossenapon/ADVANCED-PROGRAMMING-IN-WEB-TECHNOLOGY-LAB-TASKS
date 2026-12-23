import type { InputHTMLAttributes, ReactNode, SelectHTMLAttributes } from 'react'

type FieldFrameProps = {
  id: string
  label: string
  error?: string
  valid?: boolean
  children: ReactNode
}

const baseInputClass = 'w-full rounded-lg border bg-white px-3 py-2.5 text-sm text-slate-900 shadow-sm outline-none transition placeholder:text-slate-400 focus:ring-4'

export function inputClassName(error?: string, valid?: boolean) {
  if (error) return `${baseInputClass} border-rose-400 focus:border-rose-500 focus:ring-rose-100`
  if (valid) return `${baseInputClass} border-emerald-400 focus:border-emerald-500 focus:ring-emerald-100`
  return `${baseInputClass} border-slate-300 focus:border-blue-500 focus:ring-blue-100`
}

export function FieldFrame({ id, label, error, valid, children }: FieldFrameProps) {
  return (
    <div className="min-w-0">
      <label className="mb-1.5 block text-sm font-semibold text-slate-800" htmlFor={id}>{label}</label>
      {children}
      <p className={`mt-1 min-h-5 text-xs font-medium ${error ? 'text-rose-700' : valid ? 'text-emerald-700' : 'text-transparent'}`} id={`${id}-feedback`} aria-live="polite">
        {error ?? (valid ? 'Looks good' : '\u00a0')}
      </p>
    </div>
  )
}

type TextFieldProps = Omit<InputHTMLAttributes<HTMLInputElement>, 'id' | 'className'> & {
  id: string
  label: string
  error?: string
  valid?: boolean
}

export default function FormField({ id, label, error, valid, ...inputProps }: TextFieldProps) {
  return (
    <FieldFrame id={id} label={label} error={error} valid={valid}>
      <input
        {...inputProps}
        id={id}
        aria-invalid={Boolean(error)}
        aria-describedby={`${id}-feedback`}
        className={inputClassName(error, valid)}
      />
    </FieldFrame>
  )
}

type SelectFieldProps = Omit<SelectHTMLAttributes<HTMLSelectElement>, 'id' | 'className'> & {
  id: string
  label: string
  error?: string
  valid?: boolean
  children: ReactNode
}

export function SelectField({ id, label, error, valid, children, ...selectProps }: SelectFieldProps) {
  return (
    <FieldFrame id={id} label={label} error={error} valid={valid}>
      <select
        {...selectProps}
        id={id}
        aria-invalid={Boolean(error)}
        aria-describedby={`${id}-feedback`}
        className={inputClassName(error, valid)}
      >
        {children}
      </select>
    </FieldFrame>
  )
}
