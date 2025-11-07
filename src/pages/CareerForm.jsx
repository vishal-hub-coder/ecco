import axios from "axios";
import { useState } from "react";

export function CareerForm() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    education: "",
    course: "",
    skills: "",
    message: "",
  });

  const [image, setImage] = useState(null);
  const [resume, setResume] = useState(null);

  // Handle text inputs
  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  // Handle image upload
  const handleImageChange = (e) => setImage(e.target.files[0]);

  // Handle resume upload
  const handleResumeChange = (e) => setResume(e.target.files[0]);

  // Submit form
  const handleSubmit = async (e) => {
    e.preventDefault();
    const formData = new FormData();

    Object.keys(form).forEach((key) => formData.append(key, form[key]));

    if (image) formData.append("image", image);
    if (resume) formData.append("resume", resume);

    try {
      const res = await axios.post(
        "http://localhost:5000/api/career/submit",
        formData,
        { headers: { "Content-Type": "multipart/form-data" } }
      );

      alert(res.data.message);
      // Reset form
      setForm({
        name: "",
        email: "",
        phone: "",
        education: "",
        course: "",
        skills: "",
        message: "",
      });
      setImage(null);
      setResume(null);
    } catch (error) {
      console.error(error);
      alert("Error submitting form");
    }
  };

  return (
    <div className="max-w-3xl mx-auto mt-10 p-8 bg-white rounded-xl shadow-lg border border-gray-200">
      <h1 className="text-3xl font-bold mb-6 text-center text-gray-800">
        Career Form
      </h1>
      <form onSubmit={handleSubmit} className="space-y-5">
        {/* Name & Email */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <input
            name="name"
            onChange={handleChange}
            value={form.name}
            placeholder="Full Name"
            required
            className="border border-gray-300 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-indigo-400 w-full"
          />
          <input
            name="email"
            type="email"
            onChange={handleChange}
            value={form.email}
            placeholder="Email Address"
            required
            className="border border-gray-300 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-indigo-400 w-full"
          />
        </div>

        {/* Phone & Education */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <input
            name="phone"
            onChange={handleChange}
            value={form.phone}
            placeholder="Phone Number"
            className="border border-gray-300 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-indigo-400 w-full"
          />
          <input
            name="education"
            onChange={handleChange}
            value={form.education}
            placeholder="Education"
            className="border border-gray-300 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-indigo-400 w-full"
          />
        </div>

        {/* Course & Skills */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <input
            name="course"
            onChange={handleChange}
            value={form.course}
            placeholder="Course / Program"
            className="border border-gray-300 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-indigo-400 w-full"
          />
          <input
            name="skills"
            onChange={handleChange}
            value={form.skills}
            placeholder="Skills (comma separated)"
            className="border border-gray-300 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-indigo-400 w-full"
          />
        </div>

        {/* Message */}
        <textarea
          name="message"
          onChange={handleChange}
          value={form.message}
          placeholder="Additional Message"
          rows={4}
          className="border border-gray-300 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-indigo-400 w-full"
        ></textarea>

        {/* Profile Image Upload */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Upload Profile Image
          </label>
          <input
            type="file"
            accept="image/*"
            onChange={handleImageChange}
            className="border border-gray-300 rounded-lg p-2 w-full file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-indigo-100 file:text-indigo-700 hover:file:bg-indigo-200"
          />
        </div>

        {/* Resume Upload */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Upload Resume
          </label>
          <input
            type="file"
            accept=".pdf,.doc,.docx"
            onChange={handleResumeChange}
            className="border border-gray-300 rounded-lg p-2 w-full file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-green-100 file:text-green-700 hover:file:bg-green-200"
          />
        </div>

        {/* Submit Button */}
        <button
          type="submit"
          className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-3 px-6 rounded-lg shadow-md transition duration-300"
        >
          Submit
        </button>
      </form>
    </div>
  );
}
