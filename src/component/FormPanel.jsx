import { useState } from "react";
import { PersonalInfoForm } from "./PersonalInfoForm.jsx";
import { EducationForm } from "./EducationForm.jsx";
import { ExperienceForm } from "./ExperienceForm.jsx";
import { ProjectForm } from "./ProjectForm.jsx";
import { SkillsForm } from "./SkillsForm.jsx";

export function FormPanel({
  cvData,
  updatePersonalInfo,
  addEducation,
  deleteEducation,
  updateEducation,
  updateExperience,
  deleteExperience,
  addExperience,
  updateProject,
  deleteProject,
  addProject,
  addSkill,
  deleteSkill,
}) {
  const [openSections, setOpenSections] = useState({
    personal: true,
    education: false,
    experience: false,
  });

  const toggleSection = (section) => {
    // The () tells JS: "Everything inside is the return value."
    setOpenSections((prev) => ({ ...prev, [section]: !prev[section] }));
  };

  return (
    <div className="form-panel">
      <div className="form-container">
        <h3>Start filling up your Information!</h3>
        <Section
          title="Personal Information"
          icon={
            <svg
              xmlns="http://www.w3.org/2000/svg"
              height="30px"
              viewBox="0 -960 960 960"
              width="30px"
              fill="currentColor"
            >
              <path
                d="M367-527q-47-47-47-113t47-113q47-47 113-47t113 47q47 47 47 113t-47 113q-47 47-113 47t-113-47ZM160-160v-112q0-34 
              17.5-62.5T224-378q62-31 126-46.5T480-440q66 0 130 15.5T736-378q29 15 46.5 43.5T800-272v112H160Zm80-80h480v-32q0-11-5.5-20T700-306q-54-27-109-40.5T480-360q-56 0-111 13.5T260-306q-9 
              5-14.5 14t-5.5 20v32Zm296.5-343.5Q560-607 560-640t-23.5-56.5Q513-720 480-720t-56.5 23.5Q400-673 400-640t23.5 56.5Q447-560 480-560t56.5-23.5ZM480-640Zm0 400Z"
              />
            </svg>
          }
          isOpen={openSections.personal}
          onToggle={() => toggleSection("personal")}
        >
          <PersonalInfoForm
            personalInfo={cvData.personalInfo}
            updatePersonalInfo={updatePersonalInfo}
          />
        </Section>

        <Section
          title="Work Experience"
          icon={
            <svg
              xmlns="http://www.w3.org/2000/svg"
              height="26px"
              viewBox="0 -960 960 960"
              width="26px"
              fill="currentColor"
            >
              <path
                d="M160-120q-33 0-56.5-23.5T80-200v-440q0-33 23.5-56.5T160-720h160v-80q0-33 23.5-56.5T400-880h160q33 0 
              56.5 23.5T640-800v80h160q33 0 56.5 23.5T880-640v440q0 33-23.5 56.5T800-120H160Zm0-80h640v-440H160v440Zm240-520h160v-80H400v80ZM160-200v-440 440Z"
              />
            </svg>
          }
          isOpen={openSections.experience}
          onToggle={() => toggleSection("experience")}
        >
          <ExperienceForm
            experience={cvData.experience}
            updateExperience={updateExperience}
            deleteExperience={deleteExperience}
            addExperience={addExperience}
          />
        </Section>

        <Section
          title="Education"
          icon={
            <svg
              xmlns="http://www.w3.org/2000/svg"
              height="30px"
              viewBox="0 -960 960 960"
              width="30px"
              fill="currentColor"
            >
              <path d="M480-120 200-272v-240L40-600l440-240 440 240v320h-80v-276l-80 44v240L480-120Zm0-332 274-148-274-148-274 148 274 148Zm0 241 200-108v-151L480-360 280-470v151l200 108Zm0-241Zm0 90Zm0 0Z" />
            </svg>
          }
          isOpen={openSections.education}
          onToggle={() => toggleSection("education")}
        >
          <EducationForm
            education={cvData.education}
            addEducation={addEducation}
            updateEducation={updateEducation}
            deleteEducation={deleteEducation}
          />
        </Section>

        <Section
          title="Skills"
          icon={
            <svg
              xmlns="http://www.w3.org/2000/svg"
              height="30px"
              viewBox="0 -960 960 960"
              width="30px"
              fill="currentColor"
            >
              <path d="m480-336 128-184H494l80-280H360v320h120v144ZM400-80v-320H280v-480h400l-80 280h160L400-80Zm80-400H360h120Z" />
            </svg>
          }
          isOpen={openSections.skills}
          onToggle={() => toggleSection("skills")}
        >
          <SkillsForm
            skills={cvData.skills}
            addSkill={addSkill}
            deleteSkill={deleteSkill}
          />
        </Section>

        <Section
          title="Projects"
          icon={
            <svg
              xmlns="http://www.w3.org/2000/svg"
              height="30px"
              viewBox="0 -960 960 960"
              width="30px"
              fill="currentColor"
            >
              <path
                d="m226-559 78 33q14-28 29-54t33-52l-56-11-84 84Zm142 83 114 113q42-16 90-49t90-75q70-70 109.5-155.5T806-800q-72-5-158 
              34.5T492-656q-42 42-75 90t-49 90Zm155-121.5q0-33.5 23-56.5t57-23q34 0 57 23t23 56.5q0 33.5-23 56.5t-57 23q-34 0-57-23t-23-56.5ZM565-220l84-84-11-56q-26 18-52 32.5T532-299l33 
              79Zm313-653q19 121-23.5 235.5T708-419l20 99q4 20-2 39t-20 33L538-80l-84-197-171-171-197-84 167-168q14-14 33.5-20t39.5-2l99 20q104-104 218-147t235-24ZM157-321q35-35 85.5-35.5T328-322q35 35 34.5 85.5T327-151q-25 25-83.5 43T82-76q14-103 32-161.5t43-83.5Zm57 56q-10 10-20 
              36.5T180-175q27-4 53.5-13.5T270-208q12-12 13-29t-11-29q-12-12-29-11.5T214-265Z"
              />
            </svg>
          }
          isOpen={openSections.projects}
          onToggle={() => toggleSection("projects")}
        >
          <ProjectForm
            projects={cvData.projects}
            addProject={addProject}
            updateProject={updateProject}
            deleteProject={deleteProject}
          />
        </Section>
      </div>
    </div>
  );
}

function Section({ title, icon, isOpen, onToggle, children }) {
  return (
    <div className={`form-section ${isOpen ? "open" : "collapsed"}`}>
      <button className="section-header" onClick={onToggle}>
        <div className="section-title">
          <span className="section-icon">{icon}</span>
          <h2>{title}</h2>
        </div>
        <svg
          className={`chevron ${isOpen ? "rotate" : ""}`}
          width="20"
          height="20"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
        >
          <path d="M6 9l6 6 6-6" />
        </svg>
      </button>
      {isOpen && <div className="section-content">{children}</div>}
    </div>
  );
}
