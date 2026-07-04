function Navbar({ totalStudents }) {
  return (
    <nav className="navbar">
      <h1>🎓 Student Dashboard</h1>

      <h3>Total Students : {totalStudents}</h3>
    </nav>
  );
}

export default Navbar;