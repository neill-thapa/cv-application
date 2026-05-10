export function EducationForm({
  education,
  addEducation,
  deleteEducation,
  updateEducation,
}) {
  return (
    <div className="dynamic-section">
      {education.map((edu, index) => (
        <div key={edu.id} className="dynamic-item">
          <div className="item-header">
            <span className="item-number">Education #{index + 1}</span>
            {/* If there are more than one education items, return a button to remove the education items as well */}
            {education.length > 1 && (
              <button
                className="btn-delete-item"
                onClick={() => deleteEducation(edu.id)}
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
              <label>Institution Name *</label>
              <input
                type="text"
                placeholder="Institution name"
                value={edu.school}
                onChange={(e) => {
                  updateEducation(edu.id, "school", e.target.value);
                }}
              />
            </div>

            <div className="form-group">
              <label>Degree *</label>
              <input
                type="text"
                placeholder="Degree"
                value={edu.degree}
                onChange={(e) => {
                  updateEducation(edu.id, "degree", e.target.value);
                }}
              />
            </div>

            <div className="form-group">
              <label>Field *</label>
              <input
                type="text"
                placeholder="STEM"
                value={edu.field}
                onChange={(e) =>
                  updateEducation(edu.id, "field", e.target.value)
                }
              />
            </div>

            <div className="form-group">
              <label>Start Date</label>
              <input
                type="month"
                value={edu.startDate}
                onChange={(e) =>
                  updateEducation(edu.id, "startDate", e.target.value)
                }
              />
            </div>

            <div className="form-group">
              <label>End Date</label>
              <input
                type="month"
                value={edu.endDate}
                onChange={(e) =>
                  updateEducation(edu.id, "endDate", e.target.value)
                }
                disabled={edu.current}
              />
            </div>

            <div className="form-group full-width">
              <label className="checkbox-label">
                <input
                  type="checkbox"
                  checked={edu.current}
                  onChange={(e) =>
                    updateEducation(edu.id, "current", e.target.checked)
                  }
                />
                <span>I currently study here</span>
              </label>
            </div>
          </div>
        </div>
      ))}

      <button className="btn-add-item" onClick={addEducation} type="button">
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
        Add Education
      </button>
    </div>
  );
}
