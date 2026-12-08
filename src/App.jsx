
import { useState } from "react";
import "./App.css";

function App() {
  const [formData, setFormData] = useState({
    studentName: "",
    email: "",
    grade: "",
    subjects: [],
  });

  const [errors, setErrors] = useState({});
  const [success, setSuccess] = useState("");

  const subjectsList = ["Mathematics", "Science", "English"];

  // Handle text inputs and select
  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData({
      ...formData,
      [name]: value,
    });

    setErrors({
      ...errors,
      [name]: "",
    });

    setSuccess("");
  };

  // Handle checkbox
  const handleCheckbox = (e) => {
    const { value, checked } = e.target;

    let updatedSubjects;

    if (checked) {
      updatedSubjects = [...formData.subjects, value];
    } else {
      updatedSubjects = formData.subjects.filter(
        (subject) => subject !== value
      );
    }

    setFormData({
      ...formData,
      subjects: updatedSubjects,
    });

    setErrors({
      ...errors,
      subjects: "",
    });

    setSuccess("");
  };

  // Form Validation
  const validateForm = () => {
    let newErrors = {};

    if (!formData.studentName.trim()) {
      newErrors.studentName = "Student name is required";
    }

    if (!formData.email.trim()) {
      newErrors.email = "Email is required";
    } else if (
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)
    ) {
      newErrors.email = "Please enter a valid email";
    }

    if (!formData.grade) {
      newErrors.grade = "Please select your grade";
    }

    if (formData.subjects.length === 0) {
      newErrors.subjects = "Select at least one subject";
    }

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
  };

  // Submit Form
  const handleSubmit = (e) => {
    e.preventDefault();

    if (validateForm()) {
      setSuccess("Registration successful!");

      console.log("Student Data:", formData);

      setFormData({
        studentName: "",
        email: "",
        grade: "",
        subjects: [],
      });

      setErrors({});
    }
  };

  return (
    <div className="container">
      <form className="registration-form" onSubmit={handleSubmit}>
        <h2>Student Registration</h2>

        {/* Student Name */}
        <div className="form-group">
          <label>Student Name</label>

          <input
            type="text"
            name="studentName"
            placeholder="Enter student name"
            value={formData.studentName}
            onChange={handleChange}
          />

          {errors.studentName && (
            <p className="error">{errors.studentName}</p>
          )}
        </div>

        {/* Email */}
        <div className="form-group">
          <label>Email</label>

          <input
            type="text"
            name="email"
            placeholder="Enter email"
            value={formData.email}
            onChange={handleChange}
          />

          {errors.email && (
            <p className="error">{errors.email}</p>
          )}
        </div>

        {/* Grade Level */}
        <div className="form-group">
          <label>Grade Level</label>

          <select
            name="grade"
            value={formData.grade}
            onChange={handleChange}
          >
            <option value="">Select Grade</option>
            <option value="Grade 9">Grade 9</option>
            <option value="Grade 10">Grade 10</option>
            <option value="Grade 11">Grade 11</option>
            <option value="Grade 12">Grade 12</option>
          </select>

          {errors.grade && (
            <p className="error">{errors.grade}</p>
          )}
        </div>

        {/* Subjects Interest */}
        <div className="form-group">
          <label>Subjects Interest</label>

          {subjectsList.map((subject) => (
            <div className="checkbox-group" key={subject}>
              <input
                type="checkbox"
                id={subject}
                value={subject}
                checked={formData.subjects.includes(subject)}
                onChange={handleCheckbox}
              />

              <label htmlFor={subject}>{subject}</label>
            </div>
          ))}

          {errors.subjects && (
            <p className="error">{errors.subjects}</p>
          )}
        </div>

        {/* Success Message */}
        {success && <p className="success">{success}</p>}

        <button type="submit">Register</button>
      </form>
    </div>
  );
}

export default App;
