import StudentCard from "./StudentCard";

function StudentList({ children }) {
  return (
    <div>
      <h2 className="student-title">Student List</h2>

      <div className="student-list">
        {children}
      </div>
    </div>
  );
}

export default StudentList;