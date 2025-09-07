import "./App.css";
import reactLogo from "./assets/react.svg";

function App() {
  return (
    <div className="container">
      <header className="header">
        <img src={reactLogo} className="logo" alt="React logo" />
        <h1 className="title">ReactFacts</h1>
      </header>

      <main className="main">
        <h2 className="heading">Fun facts about React</h2>
        <ul className="facts-list">
          <li>Was first released in 2013</li>
          <li>Was originally created by Jordan Walke</li>
          <li>Has well over 200K stars on GitHub</li>
          <li>Is maintained by Meta</li>
          <li>Powers thousands of enterprise apps, including mobile apps</li>
        </ul>
      </main>
    </div>
  );
}

export default App;
