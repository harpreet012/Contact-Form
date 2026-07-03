import { useState, useEffect } from "react";
import {
  getContacts,
  deleteContact,
  markContactReadStatus,
  getDashboardStats,
} from "../services/contact.service";
import { logout } from "../services/auth.service";

function AdminDashboard({ onLogout, onGoToForm }) {
  const [contacts, setContacts] = useState([]);
  const [stats, setStats] = useState({ total: 0, today: 0, unread: 0 });
  const [page, setPage] = useState(1);
  const [limit] = useState(10);
  const [totalPages, setTotalPages] = useState(1);
  const [totalItems, setTotalItems] = useState(0);
  const [search, setSearch] = useState("");
  const [searchInput, setSearchInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [statsLoading, setStatsLoading] = useState(false);
  const [error, setError] = useState("");
  const [successMsg, setSuccessMsg] = useState("");

  const fetchStats = async () => {
    setStatsLoading(true);
    try {
      const response = await getDashboardStats();
      if (response && response.data) {
        setStats(response.data);
      }
    } catch (err) {
      console.error("Error fetching stats:", err);
    } finally {
      setStatsLoading(false);
    }
  };

  const fetchContacts = async () => {
    setLoading(true);
    setError("");
    try {
      const response = await getContacts(page, limit, search);
      if (response && response.data) {
        setContacts(response.data);
        if (response.pagination) {
          setTotalPages(response.pagination.pages || 1);
          setTotalItems(response.pagination.total || 0);
        }
      }
    } catch (err) {
      setError(err.message || "Failed to fetch contact submissions.");
    } finally {
      setLoading(false);
    }
  };

  // Fetch stats and contacts when search or page changes
  useEffect(() => {
    fetchContacts();
    fetchStats();
  }, [page, search]);

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    setSearch(searchInput);
    setPage(1); // Reset to page 1 on new search
  };

  const handleSearchClear = () => {
    setSearchInput("");
    setSearch("");
    setPage(1);
  };

  const handleToggleRead = async (id, currentReadStatus) => {
    setSuccessMsg("");
    try {
      const updatedStatus = !currentReadStatus;
      await markContactReadStatus(id, updatedStatus);
      setSuccessMsg(`Message marked as ${updatedStatus ? "read" : "unread"}.`);
      
      // Update local state to avoid full refetch
      setContacts((prev) =>
        prev.map((c) => (c._id === id ? { ...c, isRead: updatedStatus } : c))
      );
      
      // Recalculate stats locally or refetch
      fetchStats();
    } catch (err) {
      setError(err.message || "Failed to update read status.");
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this contact submission?")) {
      return;
    }
    setSuccessMsg("");
    try {
      await deleteContact(id);
      setSuccessMsg("Contact submission deleted successfully.");
      
      // If we are deleting the last item on the page, check if page needs to go down
      if (contacts.length === 1 && page > 1) {
        setPage((prev) => prev - 1);
      } else {
        fetchContacts();
      }
      fetchStats();
    } catch (err) {
      setError(err.message || "Failed to delete contact submission.");
    }
  };

  const handleLogoutClick = () => {
    logout();
    onLogout();
  };

  return (
    <div className="admin-dashboard">
      <header className="dashboard-header">
        <div>
          <span className="badge">Admin Portal</span>
          <h1>Dashboard</h1>
        </div>
        <div className="header-actions">
          <button onClick={onGoToForm} className="dashboard-btn secondary-btn">
            View Contact Form
          </button>
          <button onClick={handleLogoutClick} className="dashboard-btn logout-btn">
            Logout
          </button>
        </div>
      </header>

      {/* Statistics Section */}
      <section className="stats-grid">
        <div className="stats-card total-card">
          <div className="stats-info">
            <span className="stats-label">Total Messages</span>
            <span className="stats-number">{statsLoading ? "..." : stats.total}</span>
          </div>
        </div>
        <div className="stats-card today-card">
          <div className="stats-info">
            <span className="stats-label">Today's Messages</span>
            <span className="stats-number">{statsLoading ? "..." : stats.today}</span>
          </div>
        </div>
        <div className="stats-card unread-card">
          <div className="stats-info">
            <span className="stats-label">Unread Messages</span>
            <span className="stats-number">{statsLoading ? "..." : stats.unread}</span>
          </div>
        </div>
      </section>

      {/* Messages List Area */}
      <div className="contact-card table-card">
        <div className="table-card-header">
          <h2>Submitted Messages</h2>
          
          {/* Search Form */}
          <form onSubmit={handleSearchSubmit} className="search-form">
            <input
              type="text"
              placeholder="Search Name, Email, Subject..."
              value={searchInput}
              onChange={(e) => setSearchInput(e.target.value)}
              className="search-input"
            />
            <button type="submit" className="search-btn">
              Search
            </button>
            {(search || searchInput) && (
              <button type="button" onClick={handleSearchClear} className="clear-btn">
                Clear
              </button>
            )}
          </form>
        </div>

        {error && <div className="alert alert-error">{error}</div>}
        {successMsg && <div className="alert alert-success">{successMsg}</div>}

        {loading ? (
          <div className="loading-state">Loading submissions...</div>
        ) : contacts.length === 0 ? (
          <div className="empty-state">
            {search ? "No submissions found matching search criteria." : "No submissions available yet."}
          </div>
        ) : (
          <>
            <div className="table-wrapper">
              <table className="contacts-table">
                <thead>
                  <tr>
                    <th>Date</th>
                    <th>Contact Details</th>
                    <th>Subject</th>
                    <th>Message</th>
                    <th>Status</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {contacts.map((contact) => (
                    <tr key={contact._id} className={contact.isRead ? "row-read" : "row-unread"}>
                      <td className="date-cell">
                        {new Date(contact.createdAt).toLocaleDateString(undefined, {
                          month: "short",
                          day: "numeric",
                          year: "numeric",
                        })}
                        <div className="time-sub">
                          {new Date(contact.createdAt).toLocaleTimeString(undefined, {
                            hour: "2-digit",
                            minute: "2-digit",
                          })}
                        </div>
                      </td>
                      <td>
                        <div className="contact-name">{contact.name}</div>
                        <div className="contact-email">
                          <a href={`mailto:${contact.email}`}>{contact.email}</a>
                        </div>
                      </td>
                      <td className="subject-cell">{contact.subject}</td>
                      <td className="message-cell">
                        <div className="message-content">{contact.message}</div>
                      </td>
                      <td>
                        <span className={`status-tag ${contact.isRead ? "status-read" : "status-unread"}`}>
                          {contact.isRead ? "Read" : "Unread"}
                        </span>
                      </td>
                      <td className="actions-cell">
                        <button
                          onClick={() => handleToggleRead(contact._id, contact.isRead)}
                          className="action-btn toggle-read-btn"
                          title={contact.isRead ? "Mark as Unread" : "Mark as Read"}
                        >
                          {contact.isRead ? "Mark Unread" : "Mark Read"}
                        </button>
                        <button
                          onClick={() => handleDelete(contact._id)}
                          className="action-btn delete-btn"
                          title="Delete Contact"
                        >
                          Delete
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Pagination Panel */}
            <div className="pagination-wrapper">
              <div className="pagination-info">
                Showing {(page - 1) * limit + 1} - {Math.min(page * limit, totalItems)} of {totalItems} submissions
              </div>
              <div className="pagination-controls">
                <button
                  disabled={page <= 1}
                  onClick={() => setPage((p) => p - 1)}
                  className="page-btn"
                >
                  Prev
                </button>
                <span className="page-indicator">
                  Page {page} of {totalPages}
                </span>
                <button
                  disabled={page >= totalPages}
                  onClick={() => setPage((p) => p + 1)}
                  className="page-btn"
                >
                  Next
                </button>
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
}

export default AdminDashboard;
