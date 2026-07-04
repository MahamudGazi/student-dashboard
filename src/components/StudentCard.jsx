function StudentCard({ student, deleteStudent }) {
   if (student.name === "Crash") {
    throw new Error("Student Card Crashed!");
  }

  return (
    <div className="card">

<h2>{student.name}</h2>

<p><strong>Department:</strong> {student.department}</p>

<p><strong>CGPA:</strong> {student.cgpa}</p>

<p>
Status :
{student.isActive ? " Active" : " Inactive"}
</p>
<p>
Grade:
{
(() => {

if(student.cgpa>=3.75)
return " Excellent";

if(student.cgpa>=3.50)
return " Very Good";

return " Good";

})()
}
</p>

<button onClick={()=>deleteStudent(student.id)}>
Delete
</button>

</div>

      
  );
}

export default StudentCard;