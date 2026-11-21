export function Header({ title, subtitle, left = false }) {
  return (
    <header className={"header " + (left ? "left" : "")}>
      <h1>{title}</h1>
      {subtitle && <p>{subtitle}</p>}
    </header>
  );
}
export function Card({ title, value, color = "blue" }) {
  return (
    <section className={"stat " + color}>
      <h3>{title}</h3>
      <strong>{value}</strong>
    </section>
  );
}
export function Badge({ status }) {
  return (
    <span
      className={
        "badge " + (["Paid", "Active"].includes(status) ? "good" : "bad")
      }
    >
      {status}
    </span>
  );
}
export function Table({ heads, children }) {
  return (
    <div className="table-wrap">
      <table>
        <thead>
          <tr>
            {heads.map((h) => (
              <th key={h}>{h}</th>
            ))}
          </tr>
        </thead>
        <tbody>{children}</tbody>
      </table>
    </div>
  );
}
