import { Link } from "react-router-dom";

function Home() {
  return (
    <div className="container">
      <section className="hero">
        <div className="hero-content">
          <h1>Online Product Management System</h1>
          <p>
            Manage products easily with our simple and powerful full-stack application.
          </p>
          <Link to="/products" className="primary-btn">
            View Products
          </Link>
        </div>
      </section>

      <section className="section">
        <h2 className="section-title">What Can You Do?</h2>

        <div className="feature-grid">
          <div className="feature-card">
            <div className="feature-icon">📦</div>
            <h3>Manage Products</h3>
            <p>Add, update and delete products easily.</p>
          </div>

          <div className="feature-card">
            <div className="feature-icon">🔍</div>
            <h3>Search Products</h3>
            <p>Find products by their category.</p>
          </div>

          <div className="feature-card">
            <div className="feature-icon">⚡</div>
            <h3>Fast API</h3>
            <p>React communicates with our Express REST API.</p>
          </div>
        </div>
      </section>
    </div>
  );
}

export default Home;
