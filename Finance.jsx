import { useEffect, useState } from "react";
import { Header, Card, Badge, Table } from "../components/UI.jsx";
import { defaultFees } from "../data.js";
import { getData, saveData } from "../utils/storage.js";
const blank = { name: "", className: "", status: "Paid", amount: "" };
export default function Finance() {
  const [rows, setRows] = useState(() => getData("fees", defaultFees)),
    [form, setForm] = useState(blank);
  useEffect(() => saveData("fees", rows), [rows]);
  function submit(e) {
    e.preventDefault();
    setRows([
      ...rows,
      { ...form, id: Date.now(), amount: Number(form.amount) },
    ]);
    setForm(blank);
  }
  const paid = rows.filter((x) => x.status === "Paid"),
    unpaid = rows.filter((x) => x.status === "Unpaid"),
    sum = paid.reduce((a, x) => a + Number(x.amount), 0);
  return (
    <>
      <Header title="Finance Section" />
      <section className="panel">
        <h2>Add Student Fee</h2>
        <form className="form four" onSubmit={submit}>
          <input
            placeholder="Student Name"
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            required
          />
          <input
            placeholder="Class Name"
            value={form.className}
            onChange={(e) => setForm({ ...form, className: e.target.value })}
            required
          />
          <select
            value={form.status}
            onChange={(e) => setForm({ ...form, status: e.target.value })}
          >
            <option>Paid</option>
            <option>Unpaid</option>
          </select>
          <input
            type="number"
            min="0"
            placeholder="Amount"
            value={form.amount}
            onChange={(e) => setForm({ ...form, amount: e.target.value })}
            required
          />
          <button className="primary">Add</button>
        </form>
      </section>
      <div className="cards four gap">
        <Card title="Paid Students" value={paid.length} color="green" />
        <Card title="Unpaid Students" value={unpaid.length} color="red" />
        <Card title="Total Students" value={rows.length} />
        <Card title="Student Paid" value={"$" + sum} color="orange" />
      </div>
      <section className="panel gap">
        <h2>Finance List</h2>
        <Table heads={["ID", "Name", "Class", "Status", "Amount", "Actions"]}>
          {rows.map((x, i) => (
            <tr key={x.id}>
              <td>{i + 1}</td>
              <td>{x.name}</td>
              <td>{x.className}</td>
              <td>
                <Badge status={x.status} />
              </td>
              <td>${x.amount}</td>
              <td>
                <button
                  className="link danger"
                  onClick={() =>
                    confirm("Delete fee record?") &&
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
