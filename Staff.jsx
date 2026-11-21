import { useEffect, useState } from "react";
import { Header, Card, Badge, Table } from "../components/UI.jsx";
import { defaultStaff } from "../data.js";
import { getData, saveData } from "../utils/storage.js";
const blank = {
  name: "",
  role: "Teacher",
  email: "",
  phone: "",
  status: "Active",
};
export default function Staff() {
  const [rows, setRows] = useState(() => getData("staff", defaultStaff)),
    [form, setForm] = useState(blank),
    [show, setShow] = useState(false),
    [edit, setEdit] = useState(null),
    [search, setSearch] = useState("");
  useEffect(() => saveData("staff", rows), [rows]);
  function submit(e) {
    e.preventDefault();
    const item = { ...form, id: edit ?? Date.now() };
    setRows((old) =>
      edit ? old.map((x) => (x.id === edit ? item : x)) : [...old, item],
    );
    setForm(blank);
    setEdit(null);
    setShow(false);
  }
  const filtered = rows.filter((x) =>
    Object.values(x).join(" ").toLowerCase().includes(search.toLowerCase()),
  );
  function startEdit(x) {
    setForm({
      name: x.name,
      role: x.role,
      email: x.email,
      phone: x.phone,
      status: x.status,
    });
    setEdit(x.id);
    setShow(true);
  }
  return (
    <>
      <div className="top-row">
        <Header
          title="Staff Management"
          subtitle="Manage school staff members"
          left
        />
        <button
          className="primary"
          onClick={() => {
            setShow(!show);
            setEdit(null);
            setForm(blank);
          }}
        >
          + Add Staff
        </button>
      </div>
      <div className="cards three">
        <Card title="Total Staff" value={rows.length} />
        <Card
          title="Active Staff"
          value={rows.filter((x) => x.status === "Active").length}
          color="green"
        />
        <Card
          title="Inactive Staff"
          value={rows.filter((x) => x.status === "Inactive").length}
          color="red"
        />
      </div>
      {show && (
        <section className="panel gap">
          <h2>{edit ? "Edit Staff" : "Add New Staff"}</h2>
          <form className="form three" onSubmit={submit}>
            <input
              placeholder="Full Name"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              required
            />
            <select
              value={form.role}
              onChange={(e) => setForm({ ...form, role: e.target.value })}
            >
              <option>Teacher</option>
              <option>Accountant</option>
              <option>Administrator</option>
              <option>Principal</option>
            </select>
            <input
              type="email"
              placeholder="Email"
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
            />
            <input
              placeholder="Phone"
              value={form.phone}
              onChange={(e) => setForm({ ...form, phone: e.target.value })}
            />
            <select
              value={form.status}
              onChange={(e) => setForm({ ...form, status: e.target.value })}
            >
              <option>Active</option>
              <option>Inactive</option>
            </select>
            <button className="primary">Save Staff</button>
          </form>
        </section>
      )}
      <section className="panel gap">
        <input
          className="search"
          placeholder="Search by name, role, email, phone or status..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        <Table heads={["Name", "Role", "Email", "Phone", "Status", "Actions"]}>
          {filtered.map((x) => (
            <tr key={x.id}>
              <td>{x.name}</td>
              <td>{x.role}</td>
              <td>{x.email}</td>
              <td>{x.phone}</td>
              <td>
                <Badge status={x.status} />
              </td>
              <td>
                <button className="link" onClick={() => startEdit(x)}>
                  Edit
                </button>
                <button
                  className="link danger"
                  onClick={() =>
                    confirm("Delete staff member?") &&
                    setRows(rows.filter((y) => y.id !== x.id))
                  }
                >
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
