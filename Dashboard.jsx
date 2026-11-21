import { useEffect, useState } from "react";
import { Header, Card } from "../components/UI.jsx";
import { getData } from "../utils/storage.js";
import { defaultClasses, defaultStaff } from "../data.js";
export default function Dashboard() {
  const students = getData("students", []),
    classes = getData("classes", defaultClasses),
    staff = getData("staff", defaultStaff);
  const [attendance, setAttendance] = useState(
    () => Number(localStorage.getItem("attendance")) || 85,
  );
  useEffect(() => localStorage.setItem("attendance", attendance), [attendance]);
  return (
    <>
      <Header
        title="School Dashboard"
        subtitle="Welcome to the School Management System"
      />
      <div className="cards four">
        <Card title="Students" value={students.length || 3} />
        <Card
          title="Teachers"
          value={staff.filter((x) => x.role === "Teacher").length || 2}
          color="green"
        />
        <Card title="Classes" value={classes.length} color="orange" />
        <Card title="Departments" value="12" color="red" />
      </div>
      <div className="panels">
        <section className="panel">
          <h2>Attendance</h2>
          <p>Today's student attendance overview.</p>
          <div className="progress">
            <span style={{ width: attendance + "%" }} />
          </div>
          <b className="green-text">{attendance}% Present</b>
          <p>
            <button
              className="light"
              onClick={() => setAttendance(Math.max(0, attendance - 5))}
            >
              - 5%
            </button>{" "}
            <button
              className="light"
              onClick={() => setAttendance(Math.min(100, attendance + 5))}
            >
              + 5%
            </button>
          </p>
        </section>
        <section className="panel">
          <h2>Upcoming Events</h2>
          <ul>
            <li>Final Exams - June 12</li>
            <li>Sports Competition - June 20</li>
            <li>Graduation Ceremony - July 1</li>
          </ul>
        </section>
        <section className="panel">
          <h2>Notifications</h2>
          <ul>
            <li>New student registered</li>
            <li>School meeting tomorrow</li>
            <li>Results uploaded successfully</li>
          </ul>
        </section>
      </div>
    </>
  );
}
