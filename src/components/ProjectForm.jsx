// Handles adding new projects with validation and error feedback

import { useState } from "react";

function ProjectForm({ onAddProject, projects }) {

  // Stores form input values
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");

  // Stores validation error messages
  const [error, setError] = useState("");

  // Handles form submission
  const handleSubmit = (e) => {
    e.preventDefault();

    // Clears previous error
    setError("");

    // Validation: empty fields check
    if (!title.trim() || !description.trim()) {
      setError("Both title and description are required");
      return;
    }

    // Duplicate check (case-insensitive)
    const exists = projects.some(
      (p) => p.title.toLowerCase() === title.toLowerCase()
    );

    if (exists) {
      setError("A project with this title already exists");
      return;
    }

    // Adds project to parent state
    onAddProject({ title, description });

    // Reset form after success
    setTitle("");
    setDescription("");
  };

  return (
    // Form container card
    <div className="bg-orange-50 border border-orange-200 p-3 rounded-lg">

      {/* Form title */}
      <h2 className="text-sm font-semibold text-orange-600 mb-2">
        Add Project
      </h2>

      {/* Form */}
      <form onSubmit={handleSubmit} className="space-y-2">

        {/* Project title input */}
        <input
          className="w-full border p-2 rounded text-sm focus:outline-none focus:ring-2 focus:ring-orange-400"
          placeholder="Project title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />

        {/* Project description input */}
        <textarea
          className="w-full border p-2 rounded text-sm focus:outline-none focus:ring-2 focus:ring-orange-400"
          placeholder="Project description"
          rows="2"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        />

        {/* Error message display */}
        {error && (
          <p className="text-red-500 text-xs">{error}</p>
        )}

        {/* Submit button */}
        <button
          type="submit"
          className="w-full bg-orange-500 text-white py-2 rounded text-sm cursor-pointer hover:bg-orange-600 transition"
        >
          Add Project
        </button>

      </form>
    </div>
  );
}

export default ProjectForm;