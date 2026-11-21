import { useEffect, useState } from "react";
import { Header, Table } from "../components/UI.jsx";
import { getData, saveData } from "../utils/storage.js";
export default function Students() {
  const [rows, setRows] = useState(() => getData("students", [])),
    [search, setSearch] = useState("");
  useEffect(() => {
    const refresh = () => setRows(getData("students", []));
    window.addEventListener("focus", refresh);
    return () => window.removeEventListener("focus", refresh);
  }, []);
  const filtered = rows.filter((x) =>
    (x.fullName + " " + x.email + " " + x.phone)
      .toLowerCase()
      .includes(search.toLowerCase()),
  );
  function remove(id) {
    if (confirm("Delete this student?")) {
      const updated = rows.filter((x) => x.id !== id);
      setRows(updated);
      saveData("students", updated);
    }
  }
  return (
    <>
      <Header
        title="Students Management"
        subtitle="View and manage registered students"
        left
      />
      <section className="panel">
        <input
          className="search"
          placeholder="Search by name, email or phone..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        <Table
          heads={[
            "Student Name",
            "Gender",
            "Date of Birth",
            "Phone",
            "Email",
            "Actions",
          ]}
        >
          {filtered.map((x) => (
            <tr key={x.id}>
              <td>{x.fullName}</td>
              <td>{x.gender}</td>
              <td>{x.dob}</td>
              <td>{x.phone || "—"}</td>
              <td>{x.email || "—"}</td>
              <td>
                <button className="link danger" onClick={() => remove(x.id)}>
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </Table>
        {!filtered.length && (
          <p>No students found. Register a student first.</p>
        )}
      </section>
    </>
  );
}
