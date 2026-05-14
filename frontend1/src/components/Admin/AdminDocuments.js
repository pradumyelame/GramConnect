import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowLeft, CheckCircle, AlertCircle } from "lucide-react";
import "./AdminDocuments.css";

const AdminDocuments = () => {
  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [modalOpen, setModalOpen] = useState(false);
  const [selectedApp, setSelectedApp] = useState(null);
  const [reviewAction, setReviewAction] = useState(""); // "approve" or "reject"
  const [reviewComments, setReviewComments] = useState("");
  const [notification, setNotification] = useState({ show: false, message: '', type: 'success' });

  const showToast = (message, type = 'success') => {
    setNotification({ show: true, message, type });
    setTimeout(() => {
      setNotification({ show: false, message: '', type: 'success' });
    }, 4000);
  };

  const fetchApplications = async () => {
    setLoading(true);
    const token = localStorage.getItem("token");
    try {
      const res = await fetch("http://localhost:5000/api/certificates/all", {
        headers: { Authorization: `Bearer ${token}` },
      });
      const data = await res.json();
      if (res.ok) {
        setApplications(data.certificates);
        setMessage("");
      } else {
        setMessage(data.message || "Failed to fetch applications");
      }
    } catch (error) {
      setMessage("Server error, please try again later.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchApplications();
  }, []);

  const openReviewModal = (app, action) => {
    setSelectedApp(app);
    setReviewAction(action);
    setReviewComments("");
    setModalOpen(true);
  };

  const closeModal = () => {
    setModalOpen(false);
    setSelectedApp(null);
    setReviewComments("");
    setReviewAction("");
  };

  const handleReviewSubmit = async () => {
    if (!selectedApp || !reviewAction) return;
    const token = localStorage.getItem("token");

    try {
      const res = await fetch(
        `http://localhost:5000/api/certificates/${reviewAction}/${selectedApp._id}`,
        {
          method: "PATCH",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({ reviewComments }),
        }
      );
      const data = await res.json();

      if (res.ok) {
        setMessage(data.message);
        setApplications((prev) =>
          reviewAction === "reject"
            ? prev.filter((app) => app._id !== selectedApp._id)
            : prev.map((app) =>
                app._id === selectedApp._id
                  ? { ...app, status: "Approved", pdfPath: data.pdfPath }
                  : app
              )
        );
        closeModal();
        showToast(data.message || "Action completed successfully!", "success");
      } else {
        showToast(data.message || "Action failed", "error");
      }
    } catch {
      showToast("Server error, please try again.", "error");
    }
  };

  const handleShow = (app) => {
    if (app.pdfPath) {
      window.open(`http://localhost:5000${app.pdfPath}`, "_blank");
    } else {
      // Fallback to API which redirects
      const token = localStorage.getItem("token");
      window.open(`http://localhost:5000/api/certificates/pdf/${app._id}`);
    }
  };

  const handleDownload = async (app) => {
    const url = app.pdfPath
      ? `http://localhost:5000${app.pdfPath}`
      : `http://localhost:5000/api/certificates/pdf/${app._id}`;
    const link = document.createElement('a');
    link.href = url;
    link.download = `certificate_${app._id}.pdf`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="admin-documents">
      {notification.show && (
        <div className={`toast-notification ${notification.type}`}>
          {notification.type === 'success' ? <CheckCircle size={20} /> : <AlertCircle size={20} />}
          {notification.message}
        </div>
      )}
      <header className="header-section" style={{ position: 'relative' }}>
        <div style={{ display: 'flex', justifyContent: 'flex-start', marginBottom: '15px' }}>
          <Link to="/admin/admindashboard" className="back-link" style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', color: '#333', textDecoration: 'none', fontWeight: 'bold', fontSize: '1.1rem' }}>
            <ArrowLeft size={20} /> Back to Dashboard
          </Link>
        </div>
        <h1 className="page-title">Certificate Applications</h1>
        {message && <p className="message">{message}</p>}
      </header>

      {loading ? (
        <p className="loading-text">Loading applications...</p>
      ) : (
        <div className="table-wrapper">
          <table className="applications-table">
            <thead>
              <tr>
                <th>Applicant</th>
                <th>Certificate Type</th>
                <th>Details</th>
                <th>Status</th>
                <th>Submitted At</th>
                <th className="actions-col">Actions</th>
              </tr>
            </thead>
            <tbody>
              {applications.length === 0 ? (
                <tr>
                  <td colSpan="6" className="empty-row">
                    No applications found.
                  </td>
                </tr>
              ) : (
                applications.map((app) => (
                  <tr key={app._id}>
                    <td><strong>{app.applicant?.fullName || "Unknown"}</strong></td>
                    <td>{app.certificateType}</td>
                    <td>
                      <button 
                        className="btn view-data-btn" 
                        onClick={() => openReviewModal(app, "view")}
                      >
                        View Form Data
                      </button>
                    </td>
                    <td>
                      <span
                        className={`status-badge status-${
                          (app.status || "pending").toLowerCase()
                        }`}
                      >
                        {app.status}
                      </span>
                    </td>
                    <td>{new Date(app.createdAt).toLocaleString()}</td>
                    <td>
                      {app.status === "Pending" ? (
                        <div className="action-buttons">
                          <button
                            className="btn approve-btn"
                            onClick={() => openReviewModal(app, "approve")}
                          >
                            Approve
                          </button>
                          <button
                            className="btn reject-btn"
                            onClick={() => openReviewModal(app, "reject")}
                          >
                            Reject
                          </button>
                        </div>
                      ) : (
                        <div className="action-buttons">
                          <button className="btn approve-btn" onClick={() => handleShow(app)}>Show</button>
                          <button className="btn reject-btn" onClick={() => handleDownload(app)}>Download</button>
                        </div>
                      )}
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      )}

      {/* Modal */}
      {modalOpen && (
        <div className="modal-overlay" onClick={closeModal}>
          <div
            className="modal-container"
            onClick={(e) => e.stopPropagation()}
            role="dialog"
            aria-modal="true"
            aria-labelledby="modal-title"
          >
            <header className="modal-header">
              <h2 id="modal-title" className="modal-title">
                {reviewAction === "view" ? "Application Details" :
                 reviewAction === "approve" ? "Approve Application" : "Reject Application"}
              </h2>
              {reviewAction !== "view" && (
                <p className="modal-description">
                  {reviewAction === "approve"
                    ? "Please add comments for approval (optional):"
                    : "Please provide reason for rejection:"}
                </p>
              )}
            </header>
            <main className="modal-content">
              {reviewAction === "view" ? (
                <div style={{ maxHeight: '400px', overflowY: 'auto', padding: '10px', backgroundColor: '#f9fafb', borderRadius: '8px', border: '1px solid #e5e7eb' }}>
                  <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
                    {selectedApp?.details && Object.entries(selectedApp.details).map(([k, v]) => (
                      <li key={k} style={{ marginBottom: '10px', wordBreak: 'break-word', borderBottom: '1px solid #e5e7eb', paddingBottom: '8px' }}>
                        <strong style={{ color: '#374151', textTransform: 'capitalize' }}>{k.replace(/([A-Z])/g, ' $1').trim()}:</strong> <span style={{ color: '#4b5563' }}>{String(v)}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ) : (
                <textarea
                  className="review-textarea"
                  value={reviewComments}
                  onChange={(e) => setReviewComments(e.target.value)}
                  rows="5"
                  placeholder="Write your comments here..."
                  autoFocus
                />
              )}
            </main>
            <footer className="modal-footer">
              <button className="close-btn" onClick={closeModal}>
                {reviewAction === "view" ? "Close" : "Cancel"}
              </button>
              {reviewAction !== "view" && (
                <button
                  className={`btn submit-btn ${reviewAction}-btn`}
                  onClick={handleReviewSubmit}
                >
                  {reviewAction === "approve" ? "Approve" : "Reject"}
                </button>
              )}
            </footer>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminDocuments;
