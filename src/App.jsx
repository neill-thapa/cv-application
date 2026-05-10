import { useState } from "react";
import { CVPreview } from "./component/CVPreview.jsx";
import { Header } from "./component/Header.jsx";
import { FormPanel } from "./component/FormPanel.jsx";

export function App() {
  const [cvData, setCvData] = useState({
    personalInfo: {
      fullName: "",
      title: "",
      email: "",
      phone: "",
      location: "",
      linkedin: "",
      portfolio: "",
      summary: "",
    },
    experience: [
      {
        id: 1,
        company: "",
        position: "",
        startDate: "",
        endDate: "",
        current: false,
        description: "",
      },
    ],
    education: [
      {
        id: 1,
        school: "",
        degree: "",
        field: "",
        startDate: "",
        endDate: "",
        current: false,
      },
    ],
    skills: [],
    projects: [
      {
        id: 1,
        name: "",
        description: "",
        technologies: "",
        link: "",
      },
    ],
  });

  // Personal info
  const updatePersonalInfo = (field, value) => {
    setCvData((prev) => ({
      ...prev,
      personalInfo: {
        ...prev.personalInfo,
        [field]: value,
      },
    }));
  };

  // Education
  const updateEducation = (id, field, value) => {
    setCvData((prev) => ({
      ...prev,
      education: prev.education.map((edu) =>
        edu.id === id ? { ...edu, [field]: value } : edu,
      ),
    }));
  };

  const addEducation = () => {
    setCvData((prev) => ({
      ...prev,
      education: [
        ...prev.education,
        {
          id: crypto.randomUUID(),
          school: "",
          degree: "",
          field: "",
          startDate: "",
          endDate: "",
          current: false,
        },
      ],
    }));
  };

  const deleteEducation = (id) => {
    setCvData((prev) => ({
      ...prev,
      education: prev.education.filter((edu) => edu.id !== id),
    }));
  };

  // Experience
  const updateExperience = (id, field, value) => {
    setCvData((prev) => ({
      ...prev,
      experience: prev.experience.map((exp) =>
        exp.id === id ? { ...exp, [field]: value } : exp,
      ),
    }));
  };

  const deleteExperience = (id) => {
    setCvData((prev) => ({
      ...prev,
      experience: prev.experience.filter((exp) => exp.id !== id),
    }));
  };

  const addExperience = () => {
    setCvData((prev) => ({
      ...prev,
      experience: [
        ...prev.experience,
        {
          id: crypto.randomUUID(),
          company: "",
          position: "",
          startDate: "",
          endDate: "",
          current: false,
          description: "",
        },
      ],
    }));
  };

  // Projects
  const updateProject = (id, field, value) => {
    setCvData((prev) => ({
      ...prev,
      projects: prev.projects.map((project) =>
        project.id === id ? { ...project, [field]: value } : project,
      ),
    }));
  };

  const deleteProject = (id) => {
    setCvData((prev) => ({
      ...prev,
      projects: prev.projects.filter((project) => project.id !== id),
    }));
  };

  const addProject = (id, field, value) => {
    setCvData((prev) => ({
      ...prev,
      projects: [
        ...prev.projects,
        {
          id: crypto.randomUUID(),
          name: "",
          description: "",
          technologies: "",
          link: "",
        },
      ],
    }));
  };

  // Skills
  const addSkill = (skill) => {
    if (skill.trim() && !cvData.skills.includes(skill.trim())) {
      setCvData((prev) => ({
        ...prev,
        skills: [...prev.skills, skill.trim()],
      }));
    }
  };

  const deleteSkill = (skillToDelete) => {
    setCvData((prev) => ({
      ...prev,
      skills: prev.skills.filter((skill) => skill !== skillToDelete),
    }));
  };

  return (
    <div className="app">
      <Header />
      <div className="main-container">
        <FormPanel
          cvData={cvData}
          updatePersonalInfo={updatePersonalInfo}
          addEducation={addEducation}
          updateEducation={updateEducation}
          deleteEducation={deleteEducation}
          updateExperience={updateExperience}
          deleteExperience={deleteExperience}
          addExperience={addExperience}
          updateProject={updateProject}
          deleteProject={deleteProject}
          addProject={addProject}
          addSkill={addSkill}
          deleteSkill={deleteSkill}
        />
        <CVPreview cvData={cvData} />
      </div>
    </div>
  );
}
