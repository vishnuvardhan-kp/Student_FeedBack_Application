import { useState } from "react";

function FeedbackForm({ addFeedback }) {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    contact: "",
    message: ""
  });

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData({
      ...formData,
      [name]: value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    addFeedback(formData);

    // Clear form
    setFormData({
      name: "",
      email: "",
      contact: "",
      message: ""
    });
  };

  return (
    <form onSubmit={handleSubmit}>
      <h2>Student Feedback</h2>

      <input
        type="text"
        name="name"
        placeholder="Student Name"
        value={formData.name}
        onChange={handleChange}
        required
      />

      <input
        type="email"
        name="email"
        placeholder="Email ID"
        value={formData.email}
        onChange={handleChange}
        required
      />

      <input
        type="text"
        name="contact"
        placeholder="Contact No"
        value={formData.contact}
        onChange={handleChange}
        required
      />

      <textarea
        name="message"
        placeholder="Feedback Message"
        value={formData.message}
        onChange={handleChange}
        required
      />

      <button type="submit">Submit</button>
    </form>
  );
}

export default FeedbackForm;