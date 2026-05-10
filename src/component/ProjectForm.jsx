export function ProjectForm({
  projects,
  addProject,
  updateProject,
  deleteProject,
}) {
  return (
    <div className="dynamic-section">
      {projects.map((project, index) => (
        <div key={project.id} className="dynamic-item">
          <div className="item-header">
            <span className="item-number">Project #{index + 1}</span>
            {projects.length > 1 && (
              <button
                className="btn-delete-item"
                onClick={() => deleteProject(project.id)}
                type="button"
              >
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                >
                  <path d="M3 6h18M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
                </svg>
                Remove
              </button>
            )}
          </div>

          <div className="form-grid">
            <div className="form-group full-width">
              <label>Project Name *</label>
              <input
                type="text"
                placeholder="E-commerce Platform"
                value={project.name}
                onChange={(e) =>
                  updateProject(project.id, "name", e.target.value)
                }
              />
            </div>

            <div className="form-group full-width">
              <label>Description</label>
              <textarea
                rows="3"
                placeholder="Brief description of the project and your role..."
                value={project.description}
                onChange={(e) =>
                  updateProject(project.id, "description", e.target.value)
                }
              />
            </div>

            <div className="form-group">
              <label>Technologies Used</label>
              <input
                type="text"
                placeholder="React, Node.js, MongoDB"
                value={project.technologies}
                onChange={(e) =>
                  updateProject(project.id, "technologies", e.target.value)
                }
              />
            </div>

            <div className="form-group">
              <label>Project Link</label>
              <input
                type="url"
                placeholder="https://github.com/..."
                value={project.link}
                onChange={(e) =>
                  updateProject(project.id, "link", e.target.value)
                }
              />
            </div>
          </div>
        </div>
      ))}

      <button className="btn-add-item" onClick={addProject} type="button">
        <svg
          width="18"
          height="18"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
        >
          <path d="M12 5v14M5 12h14" />
        </svg>
        Add Project
      </button>
    </div>
  );
}
