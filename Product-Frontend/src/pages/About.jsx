function About() {
  return (
    <div className="container">
      <section className="about-box">
        <h1>About ProductHub</h1>

        <p>
          ProductHub is a simple Online Product Management System developed as a full-stack web application.
        </p>

        <p>
          The application allows users to view, add, update, search and delete products.
        </p>

        <p>
          The frontend is developed using React.js, while the backend is developed using Node.js and Express.js.
        </p>

        <p>
          The frontend communicates with the backend through REST APIs.
        </p>

        <h2>Technologies Used</h2>

        <ul className="technology-list">
          <li>⚛️ React.js (Frontend UI & State Management)</li>
          <li>🧭 React Router (Client-side Page Navigation)</li>
          <li>🟢 Node.js (JavaScript Runtime)</li>
          <li>🚂 Express.js (REST API & Middleware Routing)</li>
          <li>🍃 MongoDB & Mongoose (NoSQL Database: product-db)</li>
          <li>🧭 MongoDB Compass (GUI Database Management on localhost:27017)</li>
          <li>🔗 REST API (HTTP GET, POST, PUT, DELETE)</li>
          <li>🎨 Responsive Modern CSS</li>
        </ul>
      </section>
    </div>
  );
}

export default About;
