import logo from './logo.svg';
import './App.css';

function App() {
  const studentName ="Thitisri";
  const course = "React Bootcamp DPU";
  return (
    <div className="App">
      <header className="App-header">
        <img src={logo} className="App-logo" alt="logo" />
        <p>
          <h1>Hi! {studentName}</h1>
          <p>Welcome to {course}</p>
          <p>Date: {new Date().toLocaleDateString("en-EN")}</p>
       </p>
        <a
          className="App-link"
          href="https://reactjs.org"
          target="_blank"
          rel="noopener noreferrer"
        >
          Learn React
        </a>
      </header>
    </div>
   );
}

export default App;