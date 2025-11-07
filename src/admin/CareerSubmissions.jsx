import { useEffect, useState } from "react";
import axios from "../api/axios"; // tumhara axios instance

const CareerSubmissions = () => {
  const [careers, setCareers] = useState([]);
  const [loading, setLoading] = useState(true);

  // Fetch career submissions
  const fetchCareers = async () => {
    try {
      const res = await axios.get("/career"); // GET /api/career
      setCareers(res.data);
      setLoading(false);
    } catch (err) {
      console.error("Error fetching careers:", err.response?.data || err.message);
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCareers();
  }, []);

  if (loading) return <p>Loading...</p>;

  if (careers.length === 0) return <p>No submissions yet.</p>;

  return (
    <div className="overflow-x-auto">
      <table className="w-full text-left border-collapse bg-gray-900 text-white rounded-lg">
        <thead>
          <tr className="border-b border-gray-700 text-yellow-400">
            <th className="p-3">Name</th>
            <th className="p-3">Email</th>
            <th className="p-3">Phone</th>
            <th className="p-3">Education</th>
            <th className="p-3">Course</th>
            <th className="p-3">Skills</th>
            <th className="p-3">Resume</th>
            <th className="p-3">Message</th>
            <th className="p-3">Status</th>
            <th className="p-3">Submitted At</th>
          </tr>
        </thead>
        <tbody>
          {careers.map((career) => (
            <tr key={career._id} className="border-b border-gray-700 hover:bg-gray-800 transition">
              <td className="p-3">{career.name}</td>
              <td className="p-3">{career.email}</td>
              <td className="p-3">{career.phone}</td>
              <td className="p-3">{career.education}</td>
              <td className="p-3">{career.course}</td>
              <td className="p-3">{career.skills.join(", ")}</td>
              <td className="p-3">
                <a
                  href={career.resume}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-blue-400 hover:underline"
                >
                  View Resume
                </a>
              </td>
              <td className="p-3">{career.message}</td>
              <td className="p-3">{career.status}</td>
              <td className="p-3">{new Date(career.createdAt).toLocaleString()}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default CareerSubmissions;
