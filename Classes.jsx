import { useEffect, useState } from "react";
import { Header, Card, Badge, Table } from "../components/UI.jsx";
import { defaultClasses } from "../data.js";
import { getData, saveData } from "../utils/storage.js";
const blank = { name: "", teacher: "", students: "" };
export default function Classes() {
  const [rows, setRows] = useState(() => getData("classes", defaultClasses)),
    [form, setForm] = useState(blank),
    [edit, setEdit] = useState(null);
  useEffect(() => saveData("classes", rows), [rows]);
  function submit(e) {
    e.preventDefault();
    const item = {
      ...form,
      id: edit ?? Date.now(),
      students: Number(form.students),
      status: "Active",
    };
    setRows((old) =>
      edit ? old.map((x) => (x.id === edit ? item : x)) : [...old, item],
    );
    setForm(blank);
    setEdit(null);
  }
  function remove(id) {
    if (confirm("Delete this class?")) setRows(rows.filter((x) => x.id !== id));
  }
  return (
    <>
      <Header
        title="Class Management"
        subtitle="Manage school classes easily"
      />
      <div className="cards three">
        <Card title="Total Classes" value={rows.length} />
        <Card
          title="Total Students"
          value={rows.reduce((a, x) => a + x.students, 0)}
          color="green"
        />
        <Card
          title="Teachers"
          value={new Set(rows.map((x) => x.teacher)).size}
          color="orange"
        />
      </div>
      <section className="panel gap">
        <h2>{edit ? "Update Class" : "Add New Class"}</h2>
        <form className="form three" onSubmit={submit}>
          <input
            placeholder="Class Name"
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            required
          />
          <input
            placeholder="Teacher Name"
            value={form.teacher}
            onChange={(e) => setForm({ ...form, teacher: e.target.value })}
            required
          />
          <input
            type="number"
            min="0"
            placeholder="Students Count"
            value={form.students}
            onChange={(e) => setForm({ ...form, students: e.target.value })}
            required
          />
          <button className="primary">
            {edit ? "Update Class" : "Add Class"}
          </button>
        </form>
      </section>
      <section className="panel">
        <h2>Class List</h2>
        <Table heads={["Class", "Teacher", "Students", "Status", "Actions"]}>
          {rows.map((x) => (
            <tr key={x.id}>
              <td>{x.name}</td>
              <td>{x.teacher}</td>
              <td>{x.students}</td>
              <td>
                <Badge status={x.status} />
              </td>
              <td>
                <button
                  className="link"
                  onClick={() => {
                    setEdit(x.id);
                    setForm({
                      name: x.name,
                      teacher: x.teacher,
                      students: String(x.students),
                    });
                  }}
                >
                  Edit
                </button>
                <button className="link danger" onClick={() => remove(x.id)}>
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </Table>
      </section>
    </>
  );
}
