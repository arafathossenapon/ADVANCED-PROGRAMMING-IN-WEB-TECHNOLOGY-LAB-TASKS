import Link from 'next/link'

export default function HomePage() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-slate-100 px-4 py-10">
      <section className="w-full max-w-xl rounded-2xl bg-white p-8 shadow-lg">
        <p className="text-sm font-semibold tracking-wide text-blue-700">AIUB STUDENT SERVICES</p>
        <h1 className="mt-3 text-3xl font-bold tracking-tight text-slate-900">Campus transport, made simpler.</h1>
        <p className="mt-3 leading-7 text-slate-600">Apply for your monthly bus pass and keep your route details in one place.</p>
        <p className="mt-6 text-sm text-slate-700">Student · MD. ARAFAT HOSSEN APON · 23-50127-1</p>
        <Link className="mt-7 inline-flex rounded-lg bg-blue-700 px-5 py-3 font-semibold text-white transition hover:bg-blue-800" href="/transport">
          Apply for a pass <span aria-hidden="true" className="ml-2">→</span>
        </Link>
      </section>
    </main>
  )
}
