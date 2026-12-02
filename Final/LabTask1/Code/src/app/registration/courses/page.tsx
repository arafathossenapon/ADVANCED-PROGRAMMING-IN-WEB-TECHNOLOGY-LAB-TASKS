import Link from 'next/link'
import { initialCourses, MAX_SEATS, type Course } from '../data'

function CourseRow({ course }: { course: Course }) {
  const seatsLeft = MAX_SEATS - course.enrolled

  return (
    <tr>
      <th scope="row">
        <Link href={`/registration/courses/${course.code.replace(' ', '-')}`}>
          {course.code}
        </Link>
      </th>
      <td>{course.name}</td>
      <td>{course.credits}</td>
      <td>{course.prereq.length ? course.prereq.join(', ') : 'None'}</td>
      <td>{course.enrolled} / {MAX_SEATS}</td>
      <td>
        {seatsLeft === 0 ? (
          <strong className="course-full">FULL</strong>
        ) : (
          `${seatsLeft} ${seatsLeft === 1 ? 'seat' : 'seats'} left`
        )}
      </td>
    </tr>
  )
}

export default function OfferedCoursesPage() {
  return (
    <>
      <h1 id="courses-heading">Offered Courses</h1>
      <div className="panel course-table-panel" role="region" aria-labelledby="courses-heading" tabIndex={0}>
        <table className="course-table" aria-labelledby="courses-heading">
          <thead>
            <tr>
              <th scope="col">Code</th>
              <th scope="col">Course</th>
              <th scope="col">Credits</th>
              <th scope="col">Prerequisites</th>
              <th scope="col">Enrolled</th>
              <th scope="col">Availability</th>
            </tr>
          </thead>
          <tbody>
            {initialCourses.map((course) => <CourseRow key={course.code} course={course} />)}
          </tbody>
        </table>
      </div>
    </>
  )
}
