import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import Home from "./Home";
import JobForm from "./JobForm";
import "./App.css";

function App() {
  return (
    <Router>
      <div className="App">
        {/* Navbar */}
        <header className="header">
          <h1>Job Application Portal</h1>
          <nav>
            <Link to="/">Home</Link>
            <Link to="/apply">Apply</Link>
          </nav>
        </header>

        {/* Routes */}
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/apply" element={<JobForm />} />
        </Routes>

        {/* Footer */}
        <footer className="footer">
          <p>© {new Date().getFullYear()} Job Application Portal</p>
        </footer>
      </div>
    </Router>
  );
}

export default App;
