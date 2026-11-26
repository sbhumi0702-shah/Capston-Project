import { useState } from "react";

function Contact() {
  const API_URL = import.meta.env.VITE_API_URL || "http://localhost:8080";

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: ""
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const response = await fetch(`${API_URL}/contact`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(formData)
      });

      if (response.ok) {
        alert("Thank you! Your message has been saved in MongoDB product-db.");
        setFormData({
          name: "",
          email: "",
          message: ""
        });
      } else {
        const errorData = await response.json().catch(() => ({}));
        alert(errorData.message || "Failed to submit message. Please try again.");
      }
    } catch (err) {
      console.error("Error submitting contact form:", err);
      alert("Error connecting to server. Please check your backend.");
    }
  };

  return (
    <div className="container">
      <div className="contact-container">
        <h1>📞 Contact Us</h1>

        <p className="contact-description">
          Have any questions or feedback? Send us a message.
        </p>

        <form onSubmit={handleSubmit}>
          <input
            type="text"
            name="name"
            placeholder="Enter your name"
            value={formData.name}
            onChange={handleChange}
            required
          />

          <input
            type="email"
            name="email"
            placeholder="Enter your email"
            value={formData.email}
            onChange={handleChange}
            required
          />

          <textarea
            name="message"
            placeholder="Enter your message"
            value={formData.message}
            onChange={handleChange}
            required
          />

          <button type="submit" className="contact-btn">
            Send Message
          </button>
        </form>
      </div>
    </div>
  );
}

export default Contact;
