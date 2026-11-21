import { useState } from "react";
import { Header } from "../components/UI.jsx";
import { getData, saveData } from "../utils/storage.js";
const initial = {
  first: "",
  middle: "",
  last: "",
  gender: "",
  dob: "",
  phone: "",
  email: "",
  nationality: "Somali",
  address: "",
  guardian: "",
  guardianPhone: "",
};
export default function Registration() {
  const [form, setForm] = useState(initial),
    [message, setMessage] = useState("");
  function change(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }
  function submit(e) {
    e.preventDefault();
    const old = getData("students", []),
      fullName = [form.first, form.middle, form.last].filter(Boolean).join(" ");
    saveData("students", [...old, { ...form, id: Date.now(), fullName }]);
    setForm(initial);
    setMessage("Student registered successfully!");
  }
  const fields = [
    ["First Name", "first", "text", true],
    ["Middle Name", "middle", "text", false],
    ["Last Name", "last", "text", true],
    ["Phone Number", "phone", "tel", false],
    ["Email Address", "email", "email", false],
    ["Nationality", "nationality", "text", false],
    ["Address", "address", "text", false],
  ];
  return (
    <div className="registration">
      <section className="panel">
        <Header
          title="Student Registration"
          subtitle="Please complete the form to register a new student."
        />
        <form onSubmit={submit}>
          <h3 className="section-title">1. Student Personal Information</h3>
          <div className="form three">
            {fields.slice(0, 3).map(([label, name, type, req]) => (
              <label>
                {label}
                {req && <em> *</em>}
                <input
                  name={name}
                  type={type}
                  value={form[name]}
                  onChange={change}
                  required={req}
                />
              </label>
            ))}
            <label>
              Gender <em>*</em>
              <select
                name="gender"
                value={form.gender}
                onChange={change}
                required
              >
                <option value="">Select Gender</option>
                <option>Male</option>
                <option>Female</option>
              </select>
            </label>
            <label>
              Date of Birth <em>*</em>
              <input
                type="date"
                name="dob"
                value={form.dob}
                onChange={change}
                required
              />
            </label>
            {fields.slice(3).map(([label, name, type]) => (
              <label>
                {label}
                <input
                  name={name}
                  type={type}
                  value={form[name]}
                  onChange={change}
                />
              </label>
            ))}
          </div>
          <h3 className="section-title gap">
            2. Parent / Guardian Information
          </h3>
          <div className="form two">
            <label>
              Parent / Guardian Name
              <input name="guardian" value={form.guardian} onChange={change} />
            </label>
            <label>
              Parent / Guardian Phone
              <input
                name="guardianPhone"
                value={form.guardianPhone}
                onChange={change}
              />
            </label>
          </div>
          {message && <p className="success">{message}</p>}
          <p>
            <button className="primary">Register Student</button>{" "}
            <button
              type="button"
              className="light"
              onClick={() => {
                setForm(initial);
                setMessage("");
              }}
            >
              Clear Form
            </button>
          </p>
        </form>
      </section>
    </div>
  );
}
