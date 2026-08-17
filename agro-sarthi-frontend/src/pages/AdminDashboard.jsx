import React, { useEffect, useState, useMemo } from "react";
import { get } from "../services/api";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  Cell,
  PieChart,
  Pie,
  Legend,
} from "recharts";
import "./style/AdminDashboard.css";

function AdminDashboard() {
  const [farmers, setFarmers] = useState([]);
  const [apiHits, setApiHits] = useState({ weather: 0, gemini: 0 });
  const [notifications, setNotifications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [search, setSearch] = useState("");
  const [deleteLoading, setDeleteLoading] = useState(null);
  const [deleteModal, setDeleteModal] = useState({ isOpen: false, farmer: null });

  // ============================================================
  // FETCH DATA
  // ============================================================
  const fetchDashboardData = async (showLoader = true) => {
    try {
      if (showLoader) setLoading(true);
      else setRefreshing(true);

      const [farmersData, apiHitData, notificationData] = await Promise.all([
        get("/admin/all-farmers"),
        get("/admin/get/api-hit"),
        get("/admin/all/get-notification"),
      ]);

      setFarmers(Array.isArray(farmersData) ? farmersData : []);
      setApiHits({
        weather: apiHitData?.weather || 0,
        gemini: apiHitData?.gemini || 0,
      });
      setNotifications(Array.isArray(notificationData) ? notificationData : []);
    } catch (error) {
      console.error("Admin dashboard error:", error);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  useEffect(() => {
    fetchDashboardData();
  }, []);

  // ============================================================
  // DELETE FARMER
  // ============================================================
  const handleDeleteFarmer = async () => {
    const farmer = deleteModal.farmer;
    if (!farmer) return;
    try {
      setDeleteLoading(farmer.id);
      await get(`/admin/delete/farmer/${farmer.id}`);
      setFarmers((prev) => prev.filter((f) => f.id !== farmer.id));
      closeDeleteModal();
    } catch (error) {
      console.error("Delete error:", error);
      alert(error.message || "Failed to delete farmer");
    } finally {
      setDeleteLoading(null);
    }
  };

  const openDeleteModal = (farmer) => {
    setDeleteModal({ isOpen: true, farmer });
    document.body.style.overflow = "hidden";
  };

  const closeDeleteModal = () => {
    setDeleteModal({ isOpen: false, farmer: null });
    document.body.style.overflow = "auto";
  };

  // ============================================================
  // HELPERS
  // ============================================================
  const filteredFarmers = useMemo(() => {
    const query = search.trim().toLowerCase();
    if (!query) return farmers;
    return farmers.filter((f) =>
      [f.farmerName, f.email, f.location, f.farmingType, f.soilType]
        .filter(Boolean)
        .some((val) => String(val).toLowerCase().includes(query))
    );
  }, [farmers, search]);

  const totalApiHits = apiHits.weather + apiHits.gemini;

  const getInitials = (name) => {
    if (!name) return "F";
    return name
      .split(" ")
      .filter(Boolean)
      .slice(0, 2)
      .map((w) => w.charAt(0).toUpperCase())
      .join("");
  };

  const formatDate = (message) => {
    if (!message) return "Recently";
    const match = message.match(/time\s*:\s*(.+)$/i);
    if (!match) return "Recently";
    const date = new Date(match[1]);
    if (isNaN(date.getTime())) return "Recently";
    return date.toLocaleString("en-IN", {
      day: "2-digit",
      month: "short",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  // Data for bar chart
  const barData = [
    { name: "Weather API", hits: apiHits.weather },
    { name: "Gemini AI", hits: apiHits.gemini },
  ];
  const COLORS_BAR = ["#2d7a3a", "#7c3aed"];

  // Data for pie chart – farming type distribution
  const farmingTypeData = useMemo(() => {
    const counts = {};
    farmers.forEach((f) => {
      const type = f.farmingType || "Unknown";
      counts[type] = (counts[type] || 0) + 1;
    });
    return Object.keys(counts).map((key) => ({
      name: key,
      value: counts[key],
    }));
  }, [farmers]);

  const COLORS_PIE = ["#2d7a3a", "#7c3aed", "#f59e0b", "#3b82f6", "#ef4444", "#8b5cf6"];

  // ============================================================
  // LOADING
  // ============================================================
  if (loading) {
    return (
      <div className="admin-loading">
        <div className="spinner"></div>
        <h3>Loading AgroSarthi Dashboard</h3>
        <p>Fetching your analytics and farmer data...</p>
      </div>
    );
  }

  // ============================================================
  // RENDER
  // ============================================================
  return (
    <div className="admin-dashboard">
      {/* ===== SIDEBAR ===== */}
      <aside className="admin-sidebar">
        <div className="admin-brand">
          <div className="brand-icon">
            <i className="fas fa-leaf"></i>
          </div>
          <div>
            <h2>Agro<span>Sarthi</span></h2>
            <p>ADMIN CONSOLE</p>
          </div>
        </div>

        <nav className="admin-nav">
          <div className="nav-section">
            <span>MAIN</span>
            <a href="#" className="nav-item active">
              <i className="fas fa-chart-pie"></i> Overview
            </a>
            <a href="#" className="nav-item">
              <i className="fas fa-users"></i> Farmers
              <small>{farmers.length}</small>
            </a>
            <a href="#" className="nav-item">
              <i className="fas fa-bell"></i> Notifications
              <small>{notifications.length}</small>
            </a>
          </div>
          <div className="nav-section">
            <span>SYSTEM</span>
            <button
              className="nav-item"
              onClick={() => fetchDashboardData(false)}
              disabled={refreshing}
            >
              <i className={`fas fa-sync-alt ${refreshing ? "spinning" : ""}`}></i> Refresh
            </button>
            <button
              className="nav-item logout"
              onClick={() => {
                localStorage.clear();
                sessionStorage.clear();
                window.location.href = "/login";
              }}
            >
              <i className="fas fa-sign-out-alt"></i> Logout
            </button>
          </div>
        </nav>

        <div className="sidebar-footer">
          <div className="admin-profile">
            <div className="avatar">
              <i className="fas fa-user-shield"></i>
            </div>
            <div>
              <strong>Administrator</strong>
              <span>System Admin</span>
            </div>
          </div>
        </div>
      </aside>

      {/* ===== MAIN CONTENT ===== */}
      <main className="admin-main">
        {/* HEADER */}
        <header className="admin-header">
          <div>
            <div className="breadcrumb">
              <span>AgroSarthi</span>
              <i className="fas fa-chevron-right"></i>
              <strong>Admin Dashboard</strong>
            </div>
            <h1>Good evening, <span>Admin.</span></h1>
            <p>Monitor your platform from one place.</p>
          </div>
          <div className="header-actions">
            <button
              className="btn-refresh"
              onClick={() => fetchDashboardData(false)}
              disabled={refreshing}
            >
              <i className={`fas fa-sync-alt ${refreshing ? "spinning" : ""}`}></i>
              {refreshing ? "Refreshing..." : "Refresh"}
            </button>
            <button
              className="btn-logout"
              onClick={() => {
                localStorage.clear();
                sessionStorage.clear();
                window.location.href = "/login";
              }}
            >
              <i className="fas fa-sign-out-alt"></i> Logout
            </button>
          </div>
        </header>

        {/* STATS CARDS */}
        <section className="stats-grid">
          <div className="stat-card farmers">
            <div className="stat-icon"><i className="fas fa-users"></i></div>
            <div className="stat-info">
              <span className="stat-label">Total Farmers</span>
              <span className="stat-value">{farmers.length}</span>
            </div>
            <div className="stat-trend"><i className="fas fa-arrow-up"></i> Active</div>
          </div>
          <div className="stat-card weather">
            <div className="stat-icon"><i className="fas fa-cloud-sun"></i></div>
            <div className="stat-info">
              <span className="stat-label">Weather API</span>
              <span className="stat-value">{apiHits.weather}</span>
            </div>
            <div className="stat-trend"><i className="fas fa-check-circle"></i> Operational</div>
          </div>
          <div className="stat-card gemini">
            <div className="stat-icon"><i className="fas fa-robot"></i></div>
            <div className="stat-info">
              <span className="stat-label">Gemini AI</span>
              <span className="stat-value">{apiHits.gemini}</span>
            </div>
            <div className="stat-trend"><i className="fas fa-check-circle"></i> Operational</div>
          </div>
          <div className="stat-card total">
            <div className="stat-icon"><i className="fas fa-bolt"></i></div>
            <div className="stat-info">
              <span className="stat-label">Total API Hits</span>
              <span className="stat-value">{totalApiHits}</span>
            </div>
            <div className="stat-trend"><i className="fas fa-chart-line"></i> Live</div>
          </div>
        </section>

        {/* CHARTS ROW */}
        <div className="charts-row">
          {/* Bar Chart */}
          <section className="chart-box glass">
            <h3><i className="fas fa-chart-bar"></i> API Usage</h3>
            <div className="chart-container">
              <ResponsiveContainer width="100%" height={120}>
                <BarChart data={barData} layout="vertical" margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
                  <XAxis type="number" stroke="#b8d0b8" />
                  <YAxis type="category" dataKey="name" stroke="#b8d0b8" tick={{ fontSize: 12 }} />
                  <Tooltip
                    contentStyle={{
                      background: "rgba(0,0,0,0.75)",
                      border: "none",
                      borderRadius: "8px",
                      color: "#fff",
                    }}
                  />
                  <Bar dataKey="hits" radius={[0, 6, 6, 0]}>
                    {barData.map((entry, index) => (
                      <Cell key={index} fill={COLORS_BAR[index % COLORS_BAR.length]} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
          </section>

          {/* Pie Chart – Farming Types */}
          <section className="chart-box glass">
            <h3><i className="fas fa-seedling"></i> Farming Types</h3>
            <div className="chart-container pie-container">
              {farmingTypeData.length > 0 ? (
                <ResponsiveContainer width="100%" height={150}>
                  <PieChart>
                    <Pie
                      data={farmingTypeData}
                      cx="50%"
                      cy="50%"
                      innerRadius={40}
                      outerRadius={60}
                      paddingAngle={2}
                      dataKey="value"
                    >
                      {farmingTypeData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={COLORS_PIE[index % COLORS_PIE.length]} />
                      ))}
                    </Pie>
                    <Tooltip
                      contentStyle={{
                        background: "rgba(0,0,0,0.75)",
                        border: "none",
                        borderRadius: "8px",
                        color: "#fff",
                      }}
                    />
                    <Legend verticalAlign="bottom" height={36} iconType="circle" />
                  </PieChart>
                </ResponsiveContainer>
              ) : (
                <div className="empty-chart">No farming data</div>
              )}
            </div>
          </section>
        </div>

        {/* TWO COLUMN: FARMERS + NOTIFICATIONS */}
        <div className="two-column">
          {/* FARMERS TABLE */}
          <section className="panel glass">
            <div className="panel-header">
              <div>
                <h2><i className="fas fa-users"></i> Farmers</h2>
                <span className="badge">{farmers.length}</span>
              </div>
              <div className="search-box">
                <i className="fas fa-search"></i>
                <input
                  type="text"
                  placeholder="Search farmers..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                />
                {search && (
                  <button onClick={() => setSearch("")}>
                    <i className="fas fa-times"></i>
                  </button>
                )}
              </div>
            </div>

            <div className="table-wrapper">
              <table>
                <thead>
                  <tr>
                    <th>Farmer</th>
                    <th>Location</th>
                    <th>Farming Type</th>
                    <th>Land Area</th>
                    <th>Soil Type</th>
                    <th>Action</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredFarmers.length > 0 ? (
                    filteredFarmers.map((farmer) => (
                      <tr key={farmer.id}>
                        <td>
                          <div className="farmer-cell">
                            <div className="avatar">{getInitials(farmer.farmerName)}</div>
                            <div>
                              <strong>{farmer.farmerName || "Unknown"}</strong>
                              <span>{farmer.email || "No email"}</span>
                            </div>
                          </div>
                        </td>
                        <td><i className="fas fa-map-marker-alt"></i> {farmer.location || "—"}</td>
                        <td>{farmer.farmingType || <span className="muted">—</span>}</td>
                        <td>{farmer.landArea || <span className="muted">—</span>}</td>
                        <td>{farmer.soilType || <span className="muted">—</span>}</td>
                        <td>
                          <button
                            className="btn-delete"
                            onClick={() => openDeleteModal(farmer)}
                            disabled={deleteLoading === farmer.id}
                            title="Delete farmer"
                          >
                            {deleteLoading === farmer.id ? (
                              <i className="fas fa-spinner spinning"></i>
                            ) : (
                              <i className="fas fa-trash-alt"></i>
                            )}
                          </button>
                        </td>
                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td colSpan="6" className="empty-state">
                        <i className="fas fa-user-slash"></i>
                        <h4>No farmers found</h4>
                        <p>Try adjusting your search.</p>
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
            <div className="table-footer">
              Showing {filteredFarmers.length} of {farmers.length} farmers
            </div>
          </section>

          {/* NOTIFICATIONS */}
          <section className="panel glass">
            <div className="panel-header">
              <div>
                <h2><i className="fas fa-bell"></i> Notifications</h2>
                <span className="badge">{notifications.length}</span>
              </div>
            </div>
            <div className="notification-list">
              {notifications.length > 0 ? (
                [...notifications]
                  .reverse()
                  .map((notif) => (
                    <div className="notification-item" key={notif.id}>
                      <div className="notif-icon">
                        <i className="fas fa-user-plus"></i>
                      </div>
                      <div className="notif-content">
                        <div className="notif-title">
                          <strong>{notif.subject}</strong>
                          <span>{formatDate(notif.message)}</span>
                        </div>
                        <p>{notif.message}</p>
                      </div>
                    </div>
                  ))
              ) : (
                <div className="empty-state">
                  <i className="fas fa-bell-slash"></i>
                  <h4>No notifications</h4>
                  <p>You're all caught up.</p>
                </div>
              )}
            </div>
          </section>
        </div>

        {/* FOOTER */}
        <footer className="admin-footer">
          <span>© {new Date().getFullYear()} AgroSarthi</span>
          <span className="status">
            <span></span> All systems operational
          </span>
          <span>Admin Console v2.0</span>
        </footer>
      </main>

      {/* ===== DELETE CONFIRMATION MODAL ===== */}
      {deleteModal.isOpen && deleteModal.farmer && (
        <div className="modal-overlay" onClick={closeDeleteModal}>
          <div className="modal-content glass" onClick={(e) => e.stopPropagation()}>
            <div className="modal-icon">
              <i className="fas fa-exclamation-triangle"></i>
            </div>
            <h3>Delete Farmer</h3>
            <p>
              Are you sure you want to delete <strong>{deleteModal.farmer.farmerName || "this farmer"}</strong>?
              This action cannot be undone.
            </p>
            <div className="modal-actions">
              <button className="btn-cancel" onClick={closeDeleteModal}>Cancel</button>
              <button className="btn-confirm-delete" onClick={handleDeleteFarmer}>
                {deleteLoading === deleteModal.farmer.id ? (
                  <i className="fas fa-spinner spinning"></i>
                ) : (
                  "Delete"
                )}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default AdminDashboard;