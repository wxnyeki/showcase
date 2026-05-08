// Handles display and editing of a single project card

import { useState, useEffect } from "react";

function ProjectItem({
  project,
  onDelete,
  onEdit,
  onSave,
  editingProject,
  setEditingProject,
}) {

  // Checks if this project is currently in edit mode
  const isEditing = editingProject?.id === project.id;

  // Stores temporary input values during editing
  const [title, setTitle] = useState(project.title);
  const [description, setDescription] = useState(project.description);

  // Resets fields when edit mode is activated
  useEffect(() => {
    if (isEditing) {
      setTitle(project.title);
      setDescription(project.description);
    }
  }, [isEditing, project]);

  // Saves updated project (with validation)
  const handleSave = () => {
    if (!title.trim() || !description.trim()) return;

    onSave({
      ...project,
      title,
      description,
    });
  };

  // Creates avatar letter from project title
  const avatar = project.title?.charAt(0).toUpperCase();

  return (
    // Main card container
    <div className="border p-3 rounded-lg shadow-sm bg-white">

      {/* EDIT MODE UI */}
      {isEditing ? (
        <>
          {/* Title input */}
          <input
            className="w-full border p-2 mb-2 rounded text-sm"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />

          {/* Description input */}
          <textarea
            className="w-full border p-2 mb-2 rounded text-sm"
            rows="2"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
          />

          {/* Action buttons (stacked for clarity) */}
          <div className="flex flex-col gap-2">

            {/* Save button */}
            <button
              onClick={handleSave}
              className="bg-green-500 text-white px-3 py-1 rounded text-sm cursor-pointer hover:bg-green-600 transition"
            >
              Save
            </button>

            {/* Cancel button */}
            <button
              onClick={() => setEditingProject(null)}
              className="bg-gray-400 text-white px-3 py-1 rounded text-sm cursor-pointer hover:bg-gray-500 transition"
            >
              Cancel
            </button>

          </div>
        </>
      ) : (

        /* VIEW MODE UI */
        <div className="flex items-start gap-3">

          {/* Avatar (first letter of project title) */}
          <div className="w-10 h-10 bg-orange-500 text-white font-bold rounded-full flex items-center justify-center shadow">
            {avatar}
          </div>

          {/* Project content */}
          <div className="flex-1">

            {/* Project title */}
            <h3 className="font-semibold text-sm">
              {project.title}
            </h3>

            {/* Project description */}
            <p className="text-xs text-gray-500 mb-2">
              {project.description}
            </p>

            {/* Action buttons BELOW description */}
            <div className="flex gap-4 text-xs">

              {/* Edit action */}
              <button
                onClick={() => onEdit(project)}
                className="text-blue-500 cursor-pointer hover:underline"
              >
                Edit
              </button>

              {/* Delete action */}
              <button
                onClick={() => onDelete(project.id)}
                className="text-red-500 cursor-pointer hover:underline"
              >
                Delete
              </button>

            </div>

          </div>
        </div>
      )}
    </div>
  );
}

export default ProjectItem;