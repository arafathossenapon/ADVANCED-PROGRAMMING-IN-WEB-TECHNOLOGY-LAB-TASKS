'use client'

import { useState } from 'react'
import { initialCourses, MAX_CREDITS, MAX_SEATS, student, type Course } from '../data'

type RegistrationMessage = {
  kind: 'success' | 'error'
  text: string
}

type Registration = {
  courses: Course[]
  registered: Course[]
  message: RegistrationMessage | null
}

function CourseRow({ course, onTake }: { course: Course; onTake: (code: string) => void }) {
  const seatsLeft = MAX_SEATS - course.enrolled

  return (
    <tr>
      <th scope="row">{course.code}</th>
      <td>{course.name}</td>
      <td>{course.credits}</td>
      <td>{course.prereq.length ? course.prereq.join(', ') : 'None'}</td>
      <td>
        <span className="seat-count">{course.enrolled} / {MAX_SEATS}</span>
        {seatsLeft === 0 ? (
          <strong className="course-full">FULL</strong>
        ) : (
          `${seatsLeft} ${seatsLeft === 1 ? 'seat' : 'seats'} left`
        )}
      </td>
      <td>
        <button className="button course-action" type="button" onClick={() => onTake(course.code)}>
          Take<span className="visually-hidden"> {course.code}</span>
        </button>
      </td>
    </tr>
  )
}

type RegisteredListProps = {
  courses: Course[]
  message: RegistrationMessage | null
  onDrop: (code: string) => void
}

function RegisteredList({ courses, message, onDrop }: RegisteredListProps) {
  const totalCredits = courses.reduce((sum, course) => sum + course.credits, 0)

  return (
    <section className="panel registered-panel" aria-labelledby="registered-heading">
      <h2 id="registered-heading">Registered Courses</h2>
      <p className="credit-total">Total credits: {totalCredits} / {MAX_CREDITS}</p>
      <div role="status">
        {message && <p className={`registration-message ${message.kind}`}>{message.text}</p>}
      </div>
      {courses.length === 0 ? (
        <p className="registered-empty">No courses registered yet.</p>
      ) : (
        <ul className="registered-list">
          {courses.map((course) => (
            <li key={course.code}>
              <div>
                <strong>{course.code}</strong>
                <span>{course.name} · {course.credits} cr</span>
              </div>
              <button className="course-action drop-button" type="button" onClick={() => onDrop(course.code)}>
                Drop<span className="visually-hidden"> {course.code}</span>
              </button>
            </li>
          ))}
        </ul>
      )}
    </section>
  )
}

export default function RegisterPage() {
  const [registration, setRegistration] = useState<Registration>({
    courses: initialCourses,
    registered: [],
    message: null,
  })

  function takeCourse(code: string) {
    setRegistration((current) => {
      const course = current.courses.find((offered) => offered.code === code)
      if (!course) return current

      if (current.registered.some((registered) => registered.code === code)) {
        return { ...current, message: { kind: 'error', text: `You have already taken ${code}.` } }
      }

      const missingPrerequisite = course.prereq.find((prerequisite) => !student.completed.includes(prerequisite))
      if (missingPrerequisite) {
        return {
          ...current,
          message: { kind: 'error', text: `Cannot take ${code}. Prerequisite not completed: ${missingPrerequisite}.` },
        }
      }

      if (course.enrolled >= MAX_SEATS) {
        return { ...current, message: { kind: 'error', text: `${code} is FULL (${MAX_SEATS}/${MAX_SEATS}).` } }
      }

      const totalCredits = current.registered.reduce((sum, registered) => sum + registered.credits, 0)
      if (totalCredits + course.credits > MAX_CREDITS) {
        return {
          ...current,
          message: { kind: 'error', text: `Cannot take ${code}. Credit limit is ${MAX_CREDITS} (you have ${totalCredits} cr).` },
        }
      }

      return {
        courses: current.courses.map((offered) => offered.code === code ? { ...offered, enrolled: offered.enrolled + 1 } : offered),
        registered: [...current.registered, course],
        message: { kind: 'success', text: `${code} registered successfully.` },
      }
    })
  }

  function dropCourse(code: string) {
    setRegistration((current) => {
      if (!current.registered.some((course) => course.code === code)) return current

      return {
        courses: current.courses.map((offered) => offered.code === code ? { ...offered, enrolled: offered.enrolled - 1 } : offered),
        registered: current.registered.filter((course) => course.code !== code),
        message: { kind: 'success', text: `${code} dropped successfully.` },
      }
    })
  }

  return (
    <>
      <h1>Register for Courses</h1>
      <dl className="student-details register-student">
        <div><dt>Name</dt><dd>{student.name}</dd></div>
        <div><dt>Student ID</dt><dd>{student.id}</dd></div>
        <div><dt>Completed courses</dt><dd>{student.completed.join(', ')}</dd></div>
      </dl>
      <div className="register-layout">
        <RegisteredList courses={registration.registered} message={registration.message} onDrop={dropCourse} />
        <div className="panel course-table-panel" role="region" aria-label="Offered courses" tabIndex={0}>
          <table className="course-table register-table" aria-label="Offered courses">
            <thead>
              <tr>
                <th scope="col">Code</th>
                <th scope="col">Course</th>
                <th scope="col">Credits</th>
                <th scope="col">Prerequisites</th>
                <th scope="col">Seats</th>
                <th scope="col">Action</th>
              </tr>
            </thead>
            <tbody>
              {registration.courses.map((course) => <CourseRow key={course.code} course={course} onTake={takeCourse} />)}
            </tbody>
          </table>
        </div>
      </div>
    </>
  )
}
