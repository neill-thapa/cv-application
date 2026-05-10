export function ExperienceForm({
  experience,
  updateExperience,
  deleteExperience,
  addExperience,
}) {
  return (
    <div className="dynamic-section">
      {experience.map((exp, index) => (
        <div key={exp.id} className="dynamic-item">
          <div className="item-header">
            <span className="item-number">Experience #{index + 1}</span>
            {experience.length > 1 && (
              <button
                className="btn-delete-item"
                onClick={() => deleteExperience(exp.id)}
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
            <div className="form-group">
              <label>Company *</label>
              <input
                type="text"
                placeholder="Company name"
                value={exp.company}
                onChange={(e) => {
                  updateExperience(exp.id, "company", e.target.value);
                }}
              />
            </div>

            <div className="form-group">
              <label>Position *</label>
              <input
                type="text"
                placeholder="Position"
                value={exp.position}
                onChange={(e) => {
                  updateExperience(exp.id, "position", e.target.value);
                }}
              />
            </div>

            <div className="form-group">
              <label>Start Date</label>
              <input
                type="month"
                value={exp.startDate}
                onChange={(e) => {
                  updateExperience(exp.id, "startDate", e.target.value);
                }}
              />
            </div>

            <div className="form-group">
              <label>End Date</label>
              <input
                type="month"
                value={exp.endDate}
                onChange={(e) => {
                  updateExperience(exp.id, "endDate", e.target.value);
                }}
                disabled={exp.current}
              />
            </div>

            <div className="form-group full-width">
              <label htmlFor="description">Description</label>
              <textarea
                id="description"
                rows="4"
                placeholder="A brief description about yourself when you were working at these companies"
                value={exp.description}
                onChange={(e) =>
                  updateExperience(exp.id, "description", e.target.value)
                }
              />
            </div>

            <div className="form-group full-width">
              <label className="checkbox-label">
                <input
                  type="checkbox"
                  checked={exp.current}
                  onChange={(e) =>
                    updateExperience(exp.id, "current", e.target.checked)
                  }
                />
                <span>I currently work here</span>
              </label>
            </div>
          </div>
        </div>
      ))}

      <button className="btn-add-item" onClick={addExperience} type="button">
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
        Add Experience
      </button>
    </div>
  );
}
