import type { TransportValues } from '../validate'

type PassCardProps = {
  values: TransportValues
  onApplyAgain: () => void
}

export default function PassCard({ values, onApplyAgain }: PassCardProps) {
  const totalFare = Number(values.months) * 1500

  return (
    <section className="w-full max-w-xl overflow-hidden rounded-2xl border border-slate-200 border-t-[6px] border-t-emerald-500 bg-white p-6 shadow-xl sm:p-8" aria-labelledby="pass-card-heading">
      <p className="text-sm font-bold uppercase tracking-[0.16em] text-emerald-700">Application confirmed</p>
      <h1 id="pass-card-heading" className="mt-2 text-2xl font-bold text-slate-950">Your AIUB transport pass</h1>
      <dl className="mt-6 divide-y divide-slate-100">
        <div className="flex justify-between gap-4 py-3"><dt className="text-slate-500">Full name</dt><dd className="text-right font-semibold text-slate-900">{values.fullName}</dd></div>
        <div className="flex justify-between gap-4 py-3"><dt className="text-slate-500">Student ID</dt><dd className="font-semibold text-slate-900">{values.studentId}</dd></div>
        <div className="flex justify-between gap-4 py-3"><dt className="text-slate-500">Route</dt><dd className="font-semibold text-slate-900">{values.route}</dd></div>
        <div className="flex justify-between gap-4 py-3"><dt className="text-slate-500">Pickup slot</dt><dd className="font-semibold text-slate-900">{values.pickupSlot}</dd></div>
        <div className="flex justify-between gap-4 py-3"><dt className="text-slate-500">Months</dt><dd className="font-semibold text-slate-900">{values.months}</dd></div>
      </dl>
      <p className="mt-5 rounded-xl bg-emerald-50 p-4 text-lg font-bold text-emerald-900">Total fare payable: {totalFare.toLocaleString('en-BD')} Tk</p>
      <button className="mt-6 w-full rounded-lg border border-slate-300 px-4 py-3 font-semibold text-slate-700 transition hover:bg-slate-50" type="button" onClick={onApplyAgain}>
        Apply again
      </button>
    </section>
  )
}
