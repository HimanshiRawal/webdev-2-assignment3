import { useState } from "react";

function StudentRow({ student, updateMarks }) {

  // 🔹 State management
  const [editing, setEditing] = useState(false);
  const [tempMarks, setTempMarks] = useState(student.marks);

  // 🔹 Pass / Fail logic
  const status = student.marks >= 40 ? "Pass" : "Fail";

  // 🔹 Save updated marks
  const handleSave = () => {
    updateMarks(student.id, tempMarks);
    setEditing(false);
  };

  // 🔹 UI (JSX)
  return (
    <tr>

      {/* Student Name */}
      <td>{student.name}</td>

      {/* Marks */}
      <td className="score">
        {student.marks}
      </td>

      {/* Status */}
      <td className={status === "Pass" ? "green" : "red"}>
        {status}
      </td>

      {/* Actions */}
      <td>
        {editing ? (

          <div className="row-actions">
            <input
              type="number"
              value={tempMarks}
              onChange={(e) => setTempMarks(e.target.value)}
              className="input small"
            />

            <button onClick={handleSave}>
              Save
            </button>
          </div>

        ) : (

          <button onClick={() => setEditing(true)}>
            Edit
          </button>

        )}
      </td>

    </tr>
  );
}

export default StudentRow;