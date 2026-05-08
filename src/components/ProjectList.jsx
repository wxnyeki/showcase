// Displays list of projects or single project during edit mode

import ProjectItem from "./ProjectItem";

function ProjectList({
  projects,
  searchTerm,
  onDelete,
  onEdit,
  onSave,
  editingProject,
  setEditingProject,
}) {

  // Shows only selected project if in edit mode, otherwise shows filtered list
  const visibleProjects = editingProject
    ? projects.filter((p) => p.id === editingProject.id)
    : projects.filter((p) =>
        p.title.toLowerCase().includes(searchTerm.toLowerCase())
      );

  return (
    // Scrollable container for project cards
    <div className="flex-1 overflow-y-auto space-y-2 pr-1">

      {/* Shows message when no projects exist */}
      {visibleProjects.length === 0 ? (
        <p className="text-center text-gray-500 text-sm mt-4">
          No projects found.
        </p>
      ) : (
        // Renders each project item
        visibleProjects.map((project) => (
          <ProjectItem
            key={project.id}
            project={project}
            onDelete={onDelete}
            onEdit={onEdit}
            onSave={onSave}
            editingProject={editingProject}
            setEditingProject={setEditingProject}
          />
        ))
      )}
    </div>
  );
}

export default ProjectList;