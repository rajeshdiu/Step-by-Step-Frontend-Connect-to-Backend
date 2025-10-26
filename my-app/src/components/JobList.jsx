import { useEffect, useState } from "react";
import axios from "axios";
import "./JobList.css";

function JobList() {
  const [jobs, setJobs] = useState([]);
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

  if (loading) {
    return (
      <div className="job-list-container">
        <div className="loading">Loading jobs...</div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="job-list-container">
        <div className="error">{error}</div>
      </div>
    );
  }

  return (
    <div className="job-list-container">
      <h1>Available Jobs</h1>
      {jobs.length === 0 ? (
        <div className="no-jobs">
          <p>No jobs available at the moment.</p>
        </div>
      ) : (
        <div className="job-grid">
          {jobs.map((job) => (
            <div key={job.id} className="job-card">
              <div className="job-header">
                <h2>{job.title}</h2>
                <span className="company">{job.company}</span>
              </div>
              <div className="job-details">
                <div className="location">
                  <i className="fas fa-map-marker-alt"></i>
                  {job.location}
                </div>
                <div className="description">
                  <p>{job.description}</p>
                </div>
                <div className="posted-date">
                  Posted: {new Date(job.posted_at).toLocaleDateString()}
                </div>
              </div>
              <button className="apply-btn">Apply Now</button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default JobList;
