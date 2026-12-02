import Link from 'next/link'
import type { ReactNode } from 'react'

export default function RegistrationLayout({ children }: { children: ReactNode }) {
  return (
    <>
      <header className="site-header">
        <div className="page-width header-content">
          <Link className="site-name" href="/registration">AIUB Course Registration</Link>
          <nav aria-label="Registration">
            <Link href="/registration">Home</Link>
            <Link href="/registration/courses">Courses</Link>
            <Link href="/registration/courses/CSC-2211">Course detail</Link>
            <Link href="/registration/register">Register</Link>
          </nav>
        </div>
      </header>
      <main className="page-width main-content">{children}</main>
    </>
  )
}
