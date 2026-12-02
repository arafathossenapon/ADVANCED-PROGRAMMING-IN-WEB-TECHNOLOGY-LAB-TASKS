import Link from 'next/link'

export default function CourseNotFound() {
  return (
    <>
      <h1>404 — Course not found</h1>
      <section className="panel" aria-label="Course not found">
        <p>Check the course code or choose a course from the offered courses list.</p>
        <Link href="/registration/courses">Back to offered courses</Link>
      </section>
    </>
  )
}
