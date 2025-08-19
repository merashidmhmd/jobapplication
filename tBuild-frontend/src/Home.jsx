import { Link } from "react-router-dom";

function Home() {
  return (
    <main className="home">
      <section className="hero">
        <h2>Welcome to Our Job Portal</h2>
        <p>Find your dream job and apply easily through our application form.</p>
        <Link to="/apply">
          <button className="apply-btn">Apply Now</button>
        </Link>
      </section>

      <section className="info">
        <h3>Why Apply With Us?</h3>
        <ul>
          <li>🚀 Fast and easy application process</li>
          <li>🎯 Wide range of job opportunities</li>
          <li>🤝 Support throughout your career journey</li>
        </ul>
      </section>
    </main>
  );
}

export default Home;
