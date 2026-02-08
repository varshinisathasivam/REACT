import Student from "./Student";
import "./App.css";

function App() {
  return (
    <div className="app">
      <h1>Student Details</h1>

      <Student name="Varshini" dept="IT" year="3rd Year" />
      <Student name="sidhu" dept="CSE" year="2nd Year" />
      <Student name="Nithya" dept="ECE" year="4th Year" />
    </div>
  );
}

export default App;
