import Link from 'next/link'
import { MAX_CREDITS, MAX_SEATS, student } from './data'

const rules = [
  ['No duplicate registration', 'You can register for each course only once.'],
  ['Complete the prerequisites', 'You must have passed every prerequisite for the course.'],
  ['Check seat availability', `A course can enroll up to ${MAX_SEATS} students.`],
  ['Stay within the credit limit', `Your registered courses can total up to ${MAX_CREDITS} credits.`],
]

export default function RegistrationHomePage() {
  return (
    <>
      <h1>Welcome, {student.name}</h1>
      <section className="panel" aria-labelledby="student-heading">
        <h2 id="student-heading">Student information</h2>
        <dl className="student-details">
          <div><dt>Name</dt><dd>{student.name}</dd></div>
          <div><dt>Student ID</dt><dd>{student.id}</dd></div>
          <div><dt>Completed courses</dt><dd>{student.completed.join(', ')}</dd></div>
        </dl>
      </section>
      <section className="panel" aria-labelledby="rules-heading">
        <h2 id="rules-heading">Registration rules</h2>
        <ol className="rules">
          {rules.map(([name, description]) => (
            <li key={name}>
              <strong>{name}</strong>
              <p>{description}</p>
            </li>
          ))}
        </ol>
      </section>
      <Link className="button" href="/registration/register">Start registration</Link>
    </>
  )
}
