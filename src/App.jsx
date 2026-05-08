// Main application component handling global state, layout, and user interactions

import { useState, useEffect } from "react";
import ProjectForm from "./components/ProjectForm";
import SearchBar from "./components/SearchBar";
import ProjectList from "./components/ProjectList";
import { Toaster, toast } from "react-hot-toast";

function App() {

  // Stores all projects (loaded from localStorage)
  const [projects, setProjects] = useState(() => {
    const saved = localStorage.getItem("projects");
    return saved ? JSON.parse(saved) : [];
  });

  // Stores search input value
  const [searchTerm, setSearchTerm] = useState("");

  // Stores project currently in edit mode
  const [editingProject, setEditingProject] = useState(null);

  // Saves projects to localStorage whenever state changes
  useEffect(() => {
    localStorage.setItem("projects", JSON.stringify(projects));
  }, [projects]);

  // Adds a new project with duplicate validation
  const addProject = (project) => {
    const exists = projects.some(
      (p) => p.title.toLowerCase() === project.title.toLowerCase()
    );

    if (exists) {
      toast.error("Project already exists!");
      return;
    }

    setProjects((prev) => [
      ...prev,
      { ...project, id: Date.now() },
    ]);

    toast.success("Project added successfully");
  };

  // Deletes a project after confirmation
  const deleteProject = (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this project?"
    );

    if (!confirmDelete) return;

    setProjects((prev) => prev.filter((p) => p.id !== id));

    toast.success("Project deleted successfully");
  };

  // Activates edit mode
  const startEdit = (project) => {
    setEditingProject(project);
  };

  // Saves edited project
  const saveEdit = (updatedProject) => {
    setProjects((prev) =>
      prev.map((p) =>
        p.id === updatedProject.id ? updatedProject : p
      )
    );

    setEditingProject(null);

    toast.success("Project saved successfully");
  };

  // Filters projects based on search input
  const filteredProjects = projects.filter((p) =>
    p.title.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    // Full page wrapper
    <div className="min-h-screen bg-gradient-to-br from-orange-50 to-orange-100 flex items-center justify-center p-3 sm:p-6">

      {/* Toast container */}
      <Toaster position="top-right" />

      {/* Main app container */}
      <div className="
        w-full
        max-w-sm sm:max-w-md md:max-w-lg lg:max-w-xl
        h-[90vh] sm:h-[85vh] md:h-[80vh]
        bg-white rounded-xl shadow-lg border border-orange-200
        flex flex-col overflow-hidden
      ">

        {/* Header */}
        <h1 className="text-center text-lg sm:text-xl font-bold text-orange-600 py-3 sm:py-4 border-b">
          Project Showcase
        </h1>

        {/* Input section */}
        <div className="p-3 sm:p-4 flex flex-col gap-3 border-b">

          {!editingProject && (
            <>
              <ProjectForm
                onAddProject={addProject}
                projects={projects}
              />

              <SearchBar
                searchTerm={searchTerm}
                setSearchTerm={setSearchTerm}
              />
            </>
          )}

        </div>

        {/* Scrollable project area */}
        <div className="flex-1 overflow-y-auto p-3 sm:p-4">

          {/* EMPTY STATE UI */}
          {projects.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full text-center text-gray-500">
              <div className="text-4xl mb-2">📁</div>
              <p className="text-sm font-medium">No projects yet</p>
              <p className="text-xs">Start by adding your first project above</p>
            </div>
          ) : filteredProjects.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full text-center text-gray-500">
              <div className="text-3xl mb-2">🔍</div>
              <p className="text-sm">No matching projects found</p>
            </div>
          ) : (
            <ProjectList
              projects={editingProject ? projects : filteredProjects}
              searchTerm={searchTerm}
              onDelete={deleteProject}
              onEdit={startEdit}
              onSave={saveEdit}
              editingProject={editingProject}
              setEditingProject={setEditingProject}
            />
          )}

        </div>

      </div>
    </div>
  );
}


export default App;