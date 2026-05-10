import { useState } from "react";

export function SkillsForm({ skills, addSkill, deleteSkill }) {
  const [skillInput, setSkillInput] = useState("");

  const handleAddSkill = () => {
    if (skillInput.trim()) {
      addSkill(skillInput);
      setSkillInput("");
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === "Enter") {
      handleAddSkill();
    }
  };

  return (
    <div>
      <div className="skills-input-container">
        <input
          type="text"
          placeholder="e.g., JavaScript, React, Node.js"
          value={skillInput}
          onChange={(e) => setSkillInput(e.target.value)}
          onKeyPress={handleKeyPress}
        />
        <button type="button" onClick={handleAddSkill}>
          Add
        </button>
      </div>

      {skills.length > 0 && (
        <div className="skills-list">
          {skills.map((skill, index) => (
            <div key={index} className="skill-tag">
              <span>{skill}</span>
              <button type="button" onClick={() => deleteSkill(skill)}>
                ×
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
