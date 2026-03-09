import React from "react";
import ExcelDownload from "./ExcelDownload";

function StudentTable({ students, editStudent, deleteStudent }) {

  return (
    <div>

      <ExcelDownload students={students} />

      <table className="table table-bordered">

        <thead>
          <tr>
            <th>Name</th>
            <th>Email</th>
            <th>Age</th>
            <th>Actions</th>
          </tr>
        </thead>

        <tbody>
          {students.map((student) => (
            <tr key={student.id}>

              <td>{student.name}</td>
              <td>{student.email}</td>
              <td>{student.age}</td>

              <td>

                <button
                  className="btn btn-warning me-2"
                  onClick={() => editStudent(student)}
                >
                  Edit
                </button>

                <button
                  className="btn btn-danger"
                  onClick={() => deleteStudent(student.id)}
                >
                  Delete
                </button>

              </td>

            </tr>
          ))}
        </tbody>

      </table>

    </div>
  );
}

export default StudentTable;