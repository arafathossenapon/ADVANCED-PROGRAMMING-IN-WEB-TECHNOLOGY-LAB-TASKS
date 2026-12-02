import Link from 'next/link'
import { notFound } from 'next/navigation'
import { initialCourses, MAX_SEATS, student } from '../../data'

type CourseDetailProps = {
  params: Promise<{ code: string }>
}

export default async function CourseDetailPage({ params }: CourseDetailProps) {
  const { code } = await params
  const course = initialCourses.find((offeredCourse) => offeredCourse.code.replace(' ', '-') === code)

  if (!course) notFound()

  const missingPrerequisite = course.prereq.find((prerequisite) => !student.completed.includes(prerequisite))
  const seatsLeft = MAX_SEATS - course.enrolled

  return (
    <>
      <h1>{course.name}</h1>
      <section className="panel" aria-labelledby="course-details-heading">
        <h2 id="course-details-heading">Course details</h2>
        <dl className="student-details">
          <div>
            <dt>Course code</dt>
            <dd>{course.code}</dd>
          </div>
          <div>
            <dt>Credits</dt>
            <dd>{course.credits}</dd>
          </div>
          <div>
            <dt>Prerequisites</dt>
            <dd>{course.prereq.length ? course.prereq.join(', ') : 'None'}</dd>
          </div>
          <div>
            <dt>Enrolled</dt>
            <dd>{course.enrolled} / {MAX_SEATS}</dd>
          </div>
          <div>
            <dt>Availability</dt>
            <dd>
              {seatsLeft === 0 ? (
                <strong className="course-full">FULL</strong>
              ) : (
                `${seatsLeft} ${seatsLeft === 1 ? 'seat' : 'seats'} left`
              )}
            </dd>
          </div>
        </dl>
      </section>
      <section className="panel" aria-labelledby="eligibility-heading">
        <h2 id="eligibility-heading">Prerequisite eligibility</h2>
        {missingPrerequisite ? (
          <strong className="course-full">Not eligible: missing {missingPrerequisite}</strong>
        ) : (
          <strong>Eligible</strong>
        )}
      </section>
      <Link href="/registration/courses">Back to offered courses</Link>
    </>
  )
}
