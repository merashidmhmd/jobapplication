import { useState } from "react";

function JobForm() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    position: "",
    resume: "",
    message: "",
  });

  const handleChange = (e) => {
    const { name, value, files } = e.target;
    setFormData({
      ...formData,
      [name]: files ? files[0].name : value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert(`Application Submitted!\n\n${JSON.stringify(formData, null, 2)}`);
  };

  return (
    <main>
      <form className="job-form" onSubmit={handleSubmit}>
        <label>
          Full Name:
          <input
            type="text"
            name="name"
            required
            value={formData.name}
            onChange={handleChange}
          />
        </label>

        <label>
          Email:
          <input
            type="email"
            name="email"
            required
            value={formData.email}
            onChange={handleChange}
          />
        </label>

        <label>
          Phone Number:
          <input
            type="tel"
            name="phone"
            required
            value={formData.phone}
            onChange={handleChange}
          />
        </label>

        <label>
          Position Applied For:
          <select
            name="position"
            required
            value={formData.position}
            onChange={handleChange}
          >
            <option value="">-- Select --</option>
            <option value="Frontend Developer">Frontend Developer</option>
            <option value="Backend Developer">Backend Developer</option>
            <option value="Full Stack Developer">Full Stack Developer</option>
            <option value="UI/UX Designer">UI/UX Designer</option>
          </select>
        </label>

        <label>
          Upload Resume:
          <input type="file" name="resume" onChange={handleChange} />
        </label>

        <label>
          Cover Letter / Message:
          <textarea
            name="message"
            rows="4"
            value={formData.message}
            onChange={handleChange}
          />
        </label>

        <button type="submit">Submit Application</button>
      </form>
    </main>
  );
}

export default JobForm;
