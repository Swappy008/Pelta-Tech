import { useState, useEffect, useCallback } from "react";
import { fetchProjects, createProject as apiCreate, updateProject as apiUpdate, deleteProject as apiDelete } from "../api/api";

export function useProjects() {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const loadProjects = useCallback(async () => {
    setLoading(true); setError(null);
    try { setProjects(await fetchProjects()); }
    catch (err) { setError(err.message); }
    finally { setLoading(false); }
  }, []);

  useEffect(() => { loadProjects(); }, [loadProjects]);

  const addProject = async (name) => {
    try { const p = await apiCreate(name); setProjects((prev) => [...prev, p]); return p; }
    catch (err) { setError(err.message); return null; }
  };

  const editProject = async (id, name) => {
    try {
      const p = await apiUpdate(id, name);
      setProjects((prev) => prev.map((x) => (x.id === id ? p : x)));
      return p;
    } catch (err) { setError(err.message); return null; }
  };

  const removeProject = async (id) => {
    try { await apiDelete(id); setProjects((prev) => prev.filter((x) => x.id !== id)); return true; }
    catch (err) { setError(err.message); return false; }
  };

  return { projects, loading, error, addProject, editProject, removeProject, reload: loadProjects };
}
