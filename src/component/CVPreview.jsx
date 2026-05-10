export function CVPreview({ cvData }) {
  const formatDate = (dateString) => {
    if (!dateString) return "";

    const [year, month] = dateString.split("-");
    const monthNames = [
      "Jan",
      "Feb",
      "Mar",
      "Apr",
      "May",
      "Jun",
      "Jul",
      "Aug",
      "Sep",
      "Oct",
      "Nov",
      "Dec",
    ];
    return `${monthNames[parseInt(month) - 1]} ${year}`;
  };
  return (
    <div className="cv-preview">
      <div className="cv-page">
        {/* CV Header */}
        <div className="cv-header">
          <h1 className="cv-name">
            {cvData.personalInfo.fullName || "Your Name"}
          </h1>
          <p className="cv-title">
            {cvData.personalInfo.title || "Your Professional Title"}
          </p>
          <div className="cv-contact">
            {cvData.personalInfo.email && (
              <div className="cv-contact-item">
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                >
                  <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                  <path d="M22 6l-10 7L2 6" />
                </svg>
                {cvData.personalInfo.email}
              </div>
            )}
            {cvData.personalInfo.phone && (
              <div className="cv-contact-item">
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                >
                  <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
                </svg>
                {cvData.personalInfo.phone}
              </div>
            )}
            {cvData.personalInfo.location && (
              <div className="cv-contact-item">
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                >
                  <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                  <circle cx="12" cy="10" r="3" />
                </svg>
                {cvData.personalInfo.location}
              </div>
            )}
            {cvData.personalInfo.linkedin && (
              <div className="cv-contact-item">
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                >
                  <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6zM2 9h4v12H2z" />
                  <circle cx="4" cy="4" r="2" />
                </svg>
                {cvData.personalInfo.linkedin}
              </div>
            )}
            {cvData.personalInfo.portfolio && (
              <div className="cv-contact-item">
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                >
                  <path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71" />
                  <path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71" />
                </svg>
                {cvData.personalInfo.portfolio}
              </div>
            )}
          </div>
        </div>

        {/* CV Body */}
        <div className="cv-body">
          {/* Summary */}
          {cvData.personalInfo.summary && (
            <div className="cv-seciton">
              <h2 className="cv-section-title">Personal Summary</h2>
              <p className="cv-summary">{cvData.personalInfo.summary}</p>
            </div>
          )}

          {/* Experience */}
          {cvData.experience.some((exp) => exp.company || exp.position) && (
            <div className="cv-seciton">
              <h2 className="cv-section-title">Work Experience</h2>
              {cvData.experience.map((exp) => {
                if (!exp.company && !exp.position) return null;
                return (
                  <div key={exp.id} className="cv-item">
                    <div className="cv-item-header">
                      <div>
                        <h3 className="cv-item-title">
                          {exp.position || "Position Title"}
                        </h3>
                        <p className="cv-item-subtitle">
                          {exp.company || "Company Name"}
                        </p>
                      </div>
                      <span className="cv-item-date">
                        {exp.startDate && formatDate(exp.startDate)}
                        {exp.startDate && (exp.endDate || exp.current) && " - "}
                        {exp.current
                          ? "Present"
                          : exp.endDate && formatDate(exp.endDate)}
                      </span>
                    </div>
                    {exp.description && (
                      <p className="cv-item-description">{exp.description}</p>
                    )}
                  </div>
                );
              })}
            </div>
          )}

          {/* Education */}
          {cvData.education.some((edu) => edu.school || edu.degree) && (
            <div className="cv-section">
              <h2 className="cv-section-title">Education</h2>
              {cvData.education.map((edu) => {
                if (!edu.school && !edu.degree) return null;
                return (
                  <div key={edu.id} className="cv-item">
                    <div className="cv-item-header">
                      <div>
                        <h3 className="cv-item-title">
                          {edu.degree || "Degree"}{" "}
                          <em>{edu.field && `in ${edu.field}`}</em>
                        </h3>
                        <p className="cv-item-subtitle">
                          {edu.school || "School Name"}
                        </p>
                      </div>
                      <span className="cv-item-date">
                        {edu.startDate && formatDate(edu.startDate)}
                        {edu.startDate && (edu.endDate || edu.current) && " - "}
                        {edu.current
                          ? "Present"
                          : edu.endDate && formatDate(edu.endDate)}
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
          )}

          {/* Skills */}
          {cvData.skills.length > 0 && (
            <div className="cv-section">
              <h2 className="cv-section-title">Skills</h2>
              <div className="cv-skills">
                {cvData.skills.map((skill, index) => (
                  <div key={index} className="cv-skill">
                    {skill}
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Projects */}
          {cvData.projects.some((proj) => proj.name) && (
            <div className="cv-section">
              <h2 className="cv-section-title">Projects</h2>
              {cvData.projects.map((project) => {
                if (!project.name) return null;
                return (
                  <div key={project.id} className="cv-project">
                    <h3 className="cv-project-name">{project.name}</h3>
                    {project.description && (
                      <p className="cv-project-description">
                        {project.description}
                      </p>
                    )}
                    {project.technologies && (
                      <p className="cv-project-tech">
                        Technologies: {project.technologies}
                      </p>
                    )}
                    {project.link && (
                      <a
                        href={project.link}
                        className="cv-project-link"
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        View Project →
                      </a>
                    )}
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
