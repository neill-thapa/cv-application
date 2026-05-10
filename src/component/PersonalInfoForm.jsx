export function PersonalInfoForm({ personalInfo, updatePersonalInfo }) {
  return (
    <div className="form-grid">
      <div className="form-group full-width">
        <label htmlFor="fullName">Full Name *</label>
        <input
          id="fullName"
          type="text"
          placeholder="John Doe"
          value={personalInfo.fullName}
          onChange={(e) => updatePersonalInfo("fullName", e.target.value)}
        />
      </div>

      <div className="form-group full-width">
        <label htmlFor="title">Professional Title *</label>
        <input
          id="title"
          type="text"
          placeholder="Senior Software Engineer"
          value={personalInfo.title}
          onChange={(e) => updatePersonalInfo("title", e.target.value)}
        />
      </div>

      <div className="form-group">
        <label htmlFor="email">Email *</label>
        <input
          id="email"
          type="email"
          placeholder="john@example.com"
          value={personalInfo.email}
          onChange={(e) => updatePersonalInfo("email", e.target.value)}
        />
      </div>

      <div className="form-group">
        <label htmlFor="phone">Phone</label>
        <input
          id="phone"
          type="tel"
          placeholder="+1 (555) 123-4567"
          value={personalInfo.phone}
          onChange={(e) => updatePersonalInfo("phone", e.target.value)}
        />
      </div>

      <div className="form-group">
        <label htmlFor="location">Location</label>
        <input
          id="location"
          type="text"
          placeholder="San Francisco, CA"
          value={personalInfo.location}
          onChange={(e) => updatePersonalInfo("location", e.target.value)}
        />
      </div>

      <div className="form-group">
        <label htmlFor="linkedin">LinkedIn</label>
        <input
          id="linkedin"
          type="url"
          placeholder="linkedin.com/in/johndoe"
          value={personalInfo.linkedin}
          onChange={(e) => updatePersonalInfo("linkedin", e.target.value)}
        />
      </div>

      <div className="form-group full-width">
        <label htmlFor="portfolio">Portfolio / Website</label>
        <input
          id="portfolio"
          type="url"
          placeholder="https://johndoe.com"
          value={personalInfo.portfolio}
          onChange={(e) => updatePersonalInfo("portfolio", e.target.value)}
        />
      </div>

      <div className="form-group full-width">
        <label htmlFor="summary">Professional Summary</label>
        <textarea
          id="summary"
          rows="4"
          placeholder="A brief overview of your professional background, key achievements, and career objectives..."
          value={personalInfo.summary}
          onChange={(e) => updatePersonalInfo("summary", e.target.value)}
        />
      </div>
    </div>
  );
}
