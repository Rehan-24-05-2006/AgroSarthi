import React, { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { get, post } from "../services/api";
import "./style/CropRoadmap.css";

function CropRoadmap() {
  const [cropName, setCropName] = useState("potato");
  const [summary, setSummary] = useState(null);
  const [nextTask, setNextTask] = useState(null);
  const [rootMaps, setRootMaps] = useState([]);
  const [selectedRootMap, setSelectedRootMap] = useState(null);
  const [loading, setLoading] = useState(false);
  const [loadingTasks, setLoadingTasks] = useState(false);
  const [completingId, setCompletingId] = useState(null);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  // Helpers
  const normalizeRootMaps = (response) => {
    if (Array.isArray(response)) return response;
    if (Array.isArray(response?.data)) return response.data;
    return [];
  };

  const getCompletedCount = (rootMap) => {
    if (!Array.isArray(rootMap?.tasks)) return 0;
    return rootMap.tasks.filter((task) => task.completed === true).length;
  };

  const getTotalTasks = (rootMap) => {
    if (!Array.isArray(rootMap?.tasks)) return 0;
    return rootMap.tasks.length;
  };

  const getProgress = (rootMap) => {
    const total = getTotalTasks(rootMap);
    const completed = getCompletedCount(rootMap);
    if (!total) return 0;
    return Math.round((completed / total) * 100);
  };

  const getFirstPendingTask = (rootMap) => {
    if (!Array.isArray(rootMap?.tasks)) return null;
    return rootMap.tasks.find((task) => task.completed === false) || null;
  };

  const findRootMapForTask = (task) => {
    if (!task || !rootMaps.length) return null;
    return rootMaps.find((rootMap) =>
      rootMap?.tasks?.some(
        (rootTask) =>
          rootTask.dayFrom === task.dayFrom &&
          rootTask.dayTo === task.dayTo &&
          rootTask.startDate === task.startDate &&
          rootTask.endDate === task.endDate
      )
    ) || null;
  };

  // Fetch all data
  const fetchAllData = async () => {
    try {
      setLoadingTasks(true);
      setError("");
      const [summaryData, nextTaskData, allRootMapsData] = await Promise.all([
        get("/advise/get-rootmap-data"),
        get("/advise/next-task"),
        get("/advise/all/get-rootmaps"),
      ]);
      setSummary(summaryData);
      setNextTask(nextTaskData);
      setRootMaps(normalizeRootMaps(allRootMapsData));
    } catch (err) {
      console.error("Fetch error:", err);
      setError(err?.message || "Failed to load roadmap data.");
    } finally {
      setLoadingTasks(false);
    }
  };

  // Generate rootmap
  const generateRootMap = async (e) => {
    e.preventDefault();
    const cleanCropName = cropName.trim();
    if (!cleanCropName) {
      setError("Please enter crop name.");
      return;
    }
    try {
      setLoading(true);
      setError("");
      setSuccess("");
      const response = await post("/advise/crop", { cropName: cleanCropName });
      setSuccess(`✅ ${cleanCropName} RootMap generated successfully!`);
      if (response?.id) setSelectedRootMap(response);
      await fetchAllData();
    } catch (err) {
      console.error("Generate error:", err);
      setError(err?.message || "Failed to generate RootMap.");
    } finally {
      setLoading(false);
    }
  };

  // View rootmap
  const viewRootMap = async (rootMapId) => {
    if (!rootMapId) return;
    try {
      setError("");
      const response = await get(`/advise/get-rootmap/${rootMapId}`);
      setSelectedRootMap(response);
    } catch (err) {
      console.error("View error:", err);
      setError(err?.message || "Failed to load RootMap.");
    }
  };

  // Complete task
  const completeTask = async (rootMapId) => {
    if (!rootMapId) {
      setError("RootMap ID not found.");
      return;
    }
    try {
      setCompletingId(rootMapId);
      setError("");
      setSuccess("");
      await post(`/advise/task-complete/${rootMapId}`);
      setSuccess("✅ Next task marked as completed!");
      await fetchAllData();
      if (selectedRootMap?.id === rootMapId) {
        const updated = await get(`/advise/get-rootmap/${rootMapId}`);
        setSelectedRootMap(updated);
      }
    } catch (err) {
      console.error("Complete error:", err);
      setError(err?.message || "Failed to complete task.");
    } finally {
      setCompletingId(null);
    }
  };

  // Complete next task from next task section
  const completeNextTask = async () => {
    const parentRootMap = findRootMapForTask(nextTask);
    if (!parentRootMap?.id) {
      setError("RootMap for next task could not be found.");
      return;
    }
    await completeTask(parentRootMap.id);
  };

  useEffect(() => {
    fetchAllData();
  }, []);

  // Format date helper
  const formatDate = (dateStr) => {
    if (!dateStr) return "";
    const d = new Date(dateStr);
    return d.toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" });
  };

  return (
    <div className="roadmap-page">
      <Navbar />
      <main className="roadmap-main">

        {/* ===== HERO ===== */}
        <section className="hero-section glass">
          <div className="hero-content">
            <div className="hero-text">
              <span className="hero-tag">
                <i className="fas fa-seedling"></i> Smart Agriculture
              </span>
              <h1>Crop RootMap</h1>
              <p>
                Generate AI-powered crop treatment, fertilizer, and farming task
                roadmaps based on your crop and farm conditions.
              </p>
            </div>
            <div className="hero-stats-mini">
              <div className="mini-stat">
                <span className="mini-number">{summary?.totalRootMap || 0}</span>
                <span className="mini-label">Total Roadmaps</span>
              </div>
              <div className="mini-stat">
                <span className="mini-number">{summary?.totalTask || 0}</span>
                <span className="mini-label">Total Tasks</span>
              </div>
            </div>
          </div>
        </section>

        {/* ===== GENERATE ===== */}
        <section className="generate-section glass">
          <div className="generate-left">
            <div className="generate-icon">
              <i className="fas fa-wand-magic-sparkles"></i>
            </div>
            <div>
              <h2>Generate Crop RootMap</h2>
              <p>Enter the crop name to create a personalized AI farming roadmap</p>
            </div>
          </div>
          <form onSubmit={generateRootMap} className="generate-form">
            <div className="input-group">
              <i className="fas fa-leaf"></i>
              <input
                type="text"
                value={cropName}
                onChange={(e) => setCropName(e.target.value)}
                placeholder="Enter crop name..."
                disabled={loading}
              />
            </div>
            <button type="submit" className="btn-generate" disabled={loading}>
              {loading ? (
                <>
                  <i className="fas fa-spinner fa-spin"></i> Generating...
                </>
              ) : (
                <>
                  <i className="fas fa-wand-magic-sparkles"></i> Generate
                </>
              )}
            </button>
          </form>
        </section>

        {/* ===== MESSAGES ===== */}
        {success && (
          <div className="message-box success">
            <i className="fas fa-check-circle"></i>
            <span>{success}</span>
          </div>
        )}
        {error && (
          <div className="message-box error">
            <i className="fas fa-exclamation-circle"></i>
            <span>{error}</span>
          </div>
        )}

        {/* ===== SUMMARY STATS ===== */}
        {summary && (
          <section className="stats-section">
            <div className="stats-grid">
              <div className="stat-card glass">
                <div className="stat-icon"><i className="fas fa-map"></i></div>
                <div className="stat-info">
                  <span className="stat-label">Total RootMaps</span>
                  <span className="stat-value">{summary.totalRootMap ?? 0}</span>
                </div>
              </div>
              <div className="stat-card glass">
                <div className="stat-icon"><i className="fas fa-tasks"></i></div>
                <div className="stat-info">
                  <span className="stat-label">Total Tasks</span>
                  <span className="stat-value">{summary.totalTask ?? 0}</span>
                </div>
              </div>
              <div className="stat-card glass completed">
                <div className="stat-icon"><i className="fas fa-check-circle"></i></div>
                <div className="stat-info">
                  <span className="stat-label">Completed</span>
                  <span className="stat-value">{summary.completedTask ?? 0}</span>
                </div>
              </div>
              <div className="stat-card glass pending">
                <div className="stat-icon"><i className="fas fa-clock"></i></div>
                <div className="stat-info">
                  <span className="stat-label">Pending</span>
                  <span className="stat-value">{summary.incompletedTask ?? 0}</span>
                </div>
              </div>
            </div>
          </section>
        )}

        {/* ===== NEXT TASK ===== */}
        {nextTask && (
          <section className="next-task-section glass">
            <div className="next-task-head">
              <div>
                <span className="next-task-badge">
                  <i className="fas fa-forward"></i> Next Task
                </span>
                <h2>Day {nextTask.dayFrom} – {nextTask.dayTo}</h2>
                <p className="next-task-date">
                  <i className="fas fa-calendar"></i>
                  {formatDate(nextTask.startDate)} → {formatDate(nextTask.endDate)}
                </p>
              </div>
              <span className={`task-status-badge ${nextTask.completed ? "done" : "pending"}`}>
                {nextTask.completed ? "Completed" : "Pending"}
              </span>
            </div>

            <div className="next-task-body">
              <div className="task-row">
                <div className="task-row-icon"><i className="fas fa-seedling"></i></div>
                <div className="task-row-content">
                  <span className="task-row-label">Task</span>
                  <p>{nextTask.task}</p>
                </div>
              </div>
              <div className="task-row">
                <div className="task-row-icon"><i className="fas fa-flask"></i></div>
                <div className="task-row-content">
                  <span className="task-row-label">Fertilizer</span>
                  <p>{nextTask.fertilizer}</p>
                </div>
              </div>
              <div className="task-row">
                <div className="task-row-icon"><i className="fas fa-shield-virus"></i></div>
                <div className="task-row-content">
                  <span className="task-row-label">Treatment</span>
                  <p>{nextTask.treatment}</p>
                </div>
              </div>
            </div>

            <div className="next-task-weather">
              <div><i className="fas fa-thermometer-half"></i> {nextTask.temperature}°C</div>
              <div><i className="fas fa-cloud-rain"></i> {nextTask.rainfall} mm</div>
              <div><i className="fas fa-cloud-showers-heavy"></i> {nextTask.rainProbability}% rain</div>
            </div>

            {!nextTask.completed && (
              <div className="next-task-action">
                <button className="btn-complete large" onClick={completeNextTask} disabled={completingId !== null}>
                  {completingId !== null ? (
                    <><i className="fas fa-spinner fa-spin"></i> Completing...</>
                  ) : (
                    <><i className="fas fa-check"></i> Complete Next Task</>
                  )}
                </button>
              </div>
            )}
          </section>
        )}

        {/* ===== ALL ROOTMAPS ===== */}
        <section className="rootmaps-section">
          <div className="section-header">
            <div>
              <h2><i className="fas fa-road"></i> My Crop RootMaps</h2>
              <p>View complete crop-wise treatment roadmaps</p>
            </div>
            <span className="count-badge">{rootMaps.length} RootMaps</span>
          </div>

          {loadingTasks ? (
            <div className="loading-state glass">
              <i className="fas fa-spinner fa-spin"></i> Loading roadmaps...
            </div>
          ) : rootMaps.length === 0 ? (
            <div className="empty-state glass">
              <i className="fas fa-seedling"></i>
              <h3>No RootMap Found</h3>
              <p>Generate your first crop RootMap to start managing farming tasks.</p>
            </div>
          ) : (
            <div className="rootmaps-list">
              {rootMaps.map((rootMap, index) => {
                const id = rootMap.id || rootMap._id || rootMap.rootMapId;
                const tasks = Array.isArray(rootMap.tasks) ? rootMap.tasks : [];
                const completed = getCompletedCount(rootMap);
                const total = getTotalTasks(rootMap);
                const progress = getProgress(rootMap);
                const firstPending = getFirstPendingTask(rootMap);

                return (
                  <div className="rootmap-item glass" key={id || index}>
                    <div className="rootmap-head">
                      <div className="rootmap-title">
                        <div className="crop-icon"><i className="fas fa-seedling"></i></div>
                        <div>
                          <h3>{rootMap.cropName}</h3>
                          <span className="rootmap-dates">
                            {formatDate(rootMap.startDate)} → {formatDate(rootMap.endDate)}
                          </span>
                        </div>
                      </div>
                      <span className={`rootmap-status ${progress === 100 ? "done" : "active"}`}>
                        {completed}/{total} Completed
                      </span>
                    </div>

                    <div className="rootmap-progress">
                      <div className="progress-label">
                        <span>Progress</span>
                        <strong>{progress}%</strong>
                      </div>
                      <div className="progress-track">
                        <div className="progress-fill" style={{ width: `${progress}%` }}></div>
                      </div>
                    </div>

                    {rootMap.weatherSummary && (
                      <div className="rootmap-weather-summary">
                        <div><i className="fas fa-thermometer-half"></i> {rootMap.weatherSummary.averageTemperature}°C</div>
                        <div><i className="fas fa-cloud-rain"></i> {rootMap.weatherSummary.averageRainfall} mm</div>
                        <div><i className="fas fa-cloud-showers-heavy"></i> {rootMap.weatherSummary.expectedRainProbability}%</div>
                      </div>
                    )}

                    <div className="rootmap-tasks-preview">
                      <div className="tasks-label">
                        <span><i className="fas fa-list-check"></i> Treatment Timeline</span>
                        <span>{total} Tasks</span>
                      </div>
                      {tasks.slice(0, 2).map((task, idx) => (
                        <div key={idx} className={`preview-task ${task.completed ? "done" : "pending"}`}>
                          <span className="task-days">Day {task.dayFrom}–{task.dayTo}</span>
                          <span className="task-text">{task.task.length > 60 ? task.task.slice(0, 60) + "…" : task.task}</span>
                        </div>
                      ))}
                      {tasks.length > 2 && <div className="more-tasks">+{tasks.length - 2} more tasks</div>}
                    </div>

                    <div className="rootmap-actions">
                      <button className="btn-view" onClick={() => viewRootMap(id)}>
                        <i className="fas fa-eye"></i> View Full
                      </button>
                      {firstPending && id && (
                        <button className="btn-complete" onClick={() => completeTask(id)} disabled={completingId === id}>
                          {completingId === id ? (
                            <><i className="fas fa-spinner fa-spin"></i> Processing</>
                          ) : (
                            <><i className="fas fa-check"></i> Complete Next</>
                          )}
                        </button>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </section>

        {/* ===== MODAL ===== */}
        {selectedRootMap && (
          <div className="modal-overlay" onClick={() => setSelectedRootMap(null)}>
            <div className="modal-container glass" onClick={(e) => e.stopPropagation()}>
              <button className="modal-close" onClick={() => setSelectedRootMap(null)}>
                <i className="fas fa-times"></i>
              </button>

              <div className="modal-head">
                <div className="modal-crop-info">
                  <div className="modal-crop-icon"><i className="fas fa-seedling"></i></div>
                  <div>
                    <span>Crop RootMap</span>
                    <h2>{selectedRootMap.cropName}</h2>
                  </div>
                </div>
                <span className="modal-dates">
                  {formatDate(selectedRootMap.startDate)} → {formatDate(selectedRootMap.endDate)}
                </span>
              </div>

              {selectedRootMap.weatherSummary && (
                <div className="modal-weather-summary">
                  <div><span>Avg Temperature</span> <strong>{selectedRootMap.weatherSummary.averageTemperature}°C</strong></div>
                  <div><span>Avg Rainfall</span> <strong>{selectedRootMap.weatherSummary.averageRainfall} mm</strong></div>
                  <div><span>Rain Probability</span> <strong>{selectedRootMap.weatherSummary.expectedRainProbability}%</strong></div>
                </div>
              )}

              <div className="modal-tasks">
                <h3><i className="fas fa-road"></i> Treatment Roadmap</h3>
                {selectedRootMap.tasks?.map((task, idx) => (
                  <div key={idx} className={`modal-task ${task.completed ? "done" : "pending"}`}>
                    <div className="modal-task-head">
                      <div>
                        <span className="task-badge">
                          {task.completed ? <i className="fas fa-check"></i> : idx + 1}
                        </span>
                        <strong>Day {task.dayFrom} – {task.dayTo}</strong>
                      </div>
                      <span className={`task-status-badge ${task.completed ? "done" : "pending"}`}>
                        {task.completed ? "Completed" : "Pending"}
                      </span>
                    </div>
                    <p className="modal-task-date"><i className="fas fa-calendar"></i> {formatDate(task.startDate)} → {formatDate(task.endDate)}</p>
                    <div className="modal-task-detail">
                      <h4><i className="fas fa-seedling"></i> Task</h4>
                      <p>{task.task}</p>
                    </div>
                    <div className="modal-task-detail">
                      <h4><i className="fas fa-flask"></i> Fertilizer</h4>
                      <p>{task.fertilizer}</p>
                    </div>
                    <div className="modal-task-detail">
                      <h4><i className="fas fa-shield-virus"></i> Treatment</h4>
                      <p>{task.treatment}</p>
                    </div>
                    <div className="modal-task-weather">
                      <span><i className="fas fa-thermometer-half"></i> {task.temperature}°C</span>
                      <span><i className="fas fa-cloud-rain"></i> {task.rainfall} mm</span>
                      <span><i className="fas fa-cloud-showers-heavy"></i> {task.rainProbability}%</span>
                    </div>
                  </div>
                ))}
              </div>

              <div className="modal-footer">
                {getFirstPendingTask(selectedRootMap) ? (
                  <button
                    className="btn-complete large"
                    onClick={() => completeTask(selectedRootMap.id)}
                    disabled={completingId === selectedRootMap.id}
                  >
                    {completingId === selectedRootMap.id ? (
                      <><i className="fas fa-spinner fa-spin"></i> Processing</>
                    ) : (
                      <><i className="fas fa-check"></i> Complete Next Task</>
                    )}
                  </button>
                ) : (
                  <div className="all-done"><i className="fas fa-check-circle"></i> All Tasks Completed</div>
                )}
              </div>
            </div>
          </div>
        )}

        {/* ===== FOOTER NOTE ===== */}
        <div className="footer-note glass">
          <div className="footer-note-icon"><i className="fas fa-route"></i></div>
          <div className="footer-note-text">
            <p>Plan your farming activities with AI-generated roadmaps. Complete tasks as you go to stay ahead.</p>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}

export default CropRoadmap;