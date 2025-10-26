import { useEffect, useState } from "react";
import axios from "axios";
import "./Jobs.css";

function Jobs() {
  const [jobs, setJobs] = useState([]);
  const [title, setTitle] = useState("");
  const [company, setCompany] = useState("");
  const [location, setLocation] = useState("");
  const [description, setDescription] = useState("");
  const [editId, setEditId] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const apiURL = "http://127.0.0.1:8000/api/jobs/";

  useEffect(() => {
    fetchJobs();
  }, []);

  const fetchJobs = async () => {
    try {
      const res = await axios.get(apiURL);
      setJobs(res.data);
      setLoading(false);
    } catch (err) {
      setError("Failed to fetch jobs. Please check if the backend is running.");
      setLoading(false);
      console.error(err);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const data = { title, company, location, description };

    if (editId) {
      axios.put(`${apiURL}${editId}/`, data).then(() => {
        resetForm();
        fetchJobs();
      });
    } else {
      axios.post(apiURL, data).then(() => {
        resetForm();
        fetchJobs();
      });
    }
  };

  const handleEdit = (job) => {
    setEditId(job.id);
    setTitle(job.title);
    setCompany(job.company);
    setLocation(job.location);
    setDescription(job.description);
  };

  const handleDelete = (id) => {
    axios.delete(`${apiURL}${id}/`).then(() => fetchJobs());
  };

  const resetForm = () => {
    setEditId(null);
    setTitle("");
    setCompany("");
    setLocation("");
    setDescription("");
  };

  if (loading) {
    return <div>Loading jobs...</div>;
  }

  if (error) {
    return <div>{error}</div>;
  }

  return (
    <div className="page jobs">
      <div className="job-form-container">
        <h1>{editId ? "Edit Job" : "Add New Job"}</h1>
        <form onSubmit={handleSubmit} className="job-form">
          <div className="form-group">
            <label htmlFor="title">Job Title</label>
            <input
              id="title"
              type="text"
              placeholder="e.g. Software Engineer"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="company">Company</label>
            <input
              id="company"
              type="text"
              placeholder="e.g. Tech Corp"
              value={company}
              onChange={(e) => setCompany(e.target.value)}
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="location">Location</label>
            <input
              id="location"
              type="text"
              placeholder="e.g. New York, NY"
              value={location}
              onChange={(e) => setLocation(e.target.value)}
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="description">Job Description</label>
            <textarea
              id="description"
              placeholder="Describe the job responsibilities, requirements, and benefits..."
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              required
            />
          </div>

          <div className="form-actions">
            <button type="submit" className="submit-btn">
              {editId ? "Update Job" : "Post Job"}
            </button>
            {editId && (
              <button type="button" onClick={resetForm} className="cancel-btn">
                Cancel
              </button>
            )}
          </div>
        </form>
      </div>
    </div>
  );
}

export default Jobs;
