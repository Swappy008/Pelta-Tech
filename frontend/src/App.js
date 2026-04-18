import { useState } from "react";
import ProjectPanel from "./components/ProjectPanel";
import TaskPanel from "./components/TaskPanel";
import ToastContainer from "./components/Toast";
import { useProjects } from "./hooks/useProjects";
import { useTasks } from "./hooks/useTasks";
import { useToast } from "./hooks/useToast";
import "./App.css";

export default function App() {
  const [selectedProjectId, setSelectedProjectId] = useState(null);
  const [statusFilter, setStatusFilter] = useState("all");
  const [mobileView, setMobileView] = useState("projects"); // "projects" | "tasks"

  const { projects, loading: projLoad, error: projErr, addProject, editProject, removeProject } = useProjects();
  const { tasks, loading: taskLoad, error: taskErr, addTask, updateStatus, removeTask } = useTasks(
    selectedProjectId, statusFilter === "all" ? undefined : statusFilter
  );
  const { toasts, removeToast, toast } = useToast();

  const selectedProject = projects.find((p) => p.id === selectedProjectId);

  const handleSelectProject = (id) => {
    setSelectedProjectId(id);
    setStatusFilter("all");
    setMobileView("tasks");
  };

  const handleAddProject = async (name) => {
    const p = await addProject(name);
    if (p) toast.success(`Project "${p.name}" created!`);
    else toast.error("Failed to create project.");
  };

  const handleEditProject = async (id, name) => {
    const p = await editProject(id, name);
    if (p) toast.info(`Project renamed to "${p.name}"`);
    else toast.error("Failed to rename project.");
  };

  const handleDeleteProject = async (id) => {
    const proj = projects.find((p) => p.id === id);
    const ok = await removeProject(id);
    if (ok) {
      toast.success(`Project "${proj?.name}" deleted.`);
      if (selectedProjectId === id) { setSelectedProjectId(null); setMobileView("projects"); }
    } else {
      toast.error("Failed to delete project.");
    }
  };

  const handleAddTask = async (title) => {
    const t = await addTask(title);
    if (t) toast.success(`Task "${t.title}" added!`);
    else toast.error("Failed to add task.");
  };

  const handleDeleteTask = async (id) => {
    const task = tasks.find((t) => t.id === id);
    await removeTask(id);
    toast.success(`Task "${task?.title}" deleted.`);
  };

  const handleStatusChange = async (id, status) => {
    await updateStatus(id, status);
    toast.info(`Status updated to "${status}"`);
  };

  return (
    <div className="app">
      {/* ── Header ── */}
      <header className="app-header">
        <div className="app-header__brand">
          <div className="app-header__logo">
            <span className="logo-mark">◈</span>
          </div>
          <div className="app-header__text">
            <h1 className="app-header__title">Pelta-Tech</h1>
            <p className="app-header__sub">Project & Task Manager</p>
          </div>
        </div>

        {/* Mobile nav tabs */}
        <div className="mobile-tabs">
          <button
            className={`mobile-tab ${mobileView === "projects" ? "mobile-tab--active" : ""}`}
            onClick={() => setMobileView("projects")}
          >
            ◈ Projects
          </button>
          <button
            className={`mobile-tab ${mobileView === "tasks" ? "mobile-tab--active" : ""}`}
            onClick={() => setMobileView("tasks")}
            disabled={!selectedProject}
          >
            ◇ Tasks {selectedProject ? `· ${selectedProject.name}` : ""}
          </button>
        </div>
      </header>

      {/* ── Body ── */}
      <main className="app-body">
        <div className={`app-body__left ${mobileView === "projects" ? "mobile-visible" : "mobile-hidden"}`}>
          <ProjectPanel
            projects={projects}
            selectedId={selectedProjectId}
            onSelect={handleSelectProject}
            onAdd={handleAddProject}
            onEdit={handleEditProject}
            onDelete={handleDeleteProject}
            loading={projLoad}
            error={projErr}
          />
        </div>

        <div className={`app-body__right ${mobileView === "tasks" ? "mobile-visible" : "mobile-hidden"}`}>
          {selectedProject ? (
            <TaskPanel
              projectName={selectedProject.name}
              tasks={tasks}
              loading={taskLoad}
              error={taskErr}
              onAdd={handleAddTask}
              onStatusChange={handleStatusChange}
              onDelete={handleDeleteTask}
              statusFilter={statusFilter}
              onFilterChange={setStatusFilter}
            />
          ) : (
            <div className="empty-state">
              <div className="empty-state__graphic">
                <span className="empty-state__icon">◈</span>
                <div className="empty-state__ring" />
              </div>
              <h3>Select a Project</h3>
              <p>Choose a project from the left panel to view and manage its tasks.</p>
            </div>
          )}
        </div>
      </main>

      <ToastContainer toasts={toasts} onRemove={removeToast} />
    </div>
  );
}
