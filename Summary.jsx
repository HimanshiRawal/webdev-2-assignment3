function Summary({ students }) {

  // 🔹 Total marks
  const total = students.reduce((sum, s) => sum + s.marks, 0);

  // 🔹 Average marks
  const avg = students.length
    ? (total / students.length).toFixed(0)
    : 0;

  // 🔹 Pass count
  const pass = students.filter((s) => s.marks >= 40).length;

  // 🔹 Fail count
  const fail = students.length - pass;

  return (
    <div className="grid">

      <Card title="TOTAL" value={students.length} />

      <Card title="AVG SCORE" value={avg} />

      <Card title="PASSED" value={pass} color="green" />

      <Card title="FAILED" value={fail} color="red" />

    </div>
  );
}


// 🔹 Card Component
function Card({ title, value, color = "cyan" }) {

  return (
    <div className="card">

      <p className="title">
        {title}
      </p>

      {/* ✅ FIXED LINE */}
      <h2 className={`value ${color}`}>
        {value}
      </h2>

    </div>
  );
}

export default Summary;