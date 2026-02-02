
import './App.css'

function App() {
  const studentName: string = "Sandara Rai";
  const course: string = "BSIT";
  const isEnrolled: boolean = true;
  const subjects: string[] = ["Computer Programming", "Networking and Communication", "Database Management","Intro to Applications Development","Art Appreciation","Ethics","National Service Training Program 2", "Exercise Based Fitness"];

  return (
    <>
    <h1>{studentName}</h1>
    <p>{course}</p>
    <p>{isEnrolled ? "Student is enrolled" : "Student is not enrolled"}</p>
    <ul>
    {subjects.map((subject, index) => (
    <li key={index}>{subject}</li>
    ))}
    </ul>
    </>
  )
}

export default App
