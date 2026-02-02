
import './App.css'

function App() {
 const studentName: string ="Gabriel Mindaro";
 const course: string ="BSIT (ICT)";
 const isEnrolled: boolean=true;
 const subjects: string[] = ["Progit1","INTRCS","Computrer troubleshooting"];

  return (
    <>
    <h1>{studentName}</h1> 
    <p>{course}</p> 
    {isEnrolled ? "Student is enrolled" : "Student is not enrolled"}
    <ul> {subjects.map((subjects, index)=> {
        return (<li key={index}>{subjects}</li>);
      })} </ul>
    </>
  )
}

export default App
