const store = require("../services/store");

function createProject(req, res) {
  const { name } = req.body;
  if (!name || typeof name !== "string" || name.trim() === "")
    return res.status(400).json({ error: "Project name is required." });
  const project = store.createProject(name.trim());
  return res.status(201).json(project);
}

function getProjects(req, res) {
  return res.status(200).json(store.getAllProjects());
}

function updateProject(req, res) {
  const id = Number(req.params.id);
  if (isNaN(id)) return res.status(400).json({ error: "Invalid project id." });
  const { name } = req.body;
  if (!name || typeof name !== "string" || name.trim() === "")
    return res.status(400).json({ error: "Project name is required." });
  const project = store.updateProject(id, name.trim());
  if (!project) return res.status(404).json({ error: `Project ${id} not found.` });
  return res.status(200).json(project);
}

function deleteProject(req, res) {
  const id = Number(req.params.id);
  if (isNaN(id)) return res.status(400).json({ error: "Invalid project id." });
  const deleted = store.deleteProject(id);
  if (!deleted) return res.status(404).json({ error: `Project ${id} not found.` });
  return res.status(200).json({ message: `Project ${id} deleted.` });
}

module.exports = { createProject, getProjects, updateProject, deleteProject };
