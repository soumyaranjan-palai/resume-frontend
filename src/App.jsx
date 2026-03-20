import { useState } from "react";
import "./App.css";

function App() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    summary: "",
    skills: [""],
    projects: [{ title: "", desc: "" }],
    education: [{ degree: "", college: "", year: "" }],
    photo: null,
    experience: [{ company: "", role: "" }],
    strength: "",
    weakness: "",
    hobby: "",
  });

  const [lastEdited, setLastEdited] = useState("");

  const updateLastEdited = () => {
    setLastEdited(new Date().toLocaleString());
  };

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    updateLastEdited();
  };

 
  const capitalize = (text) =>
    text
      .split(" ")
      .map((w) => w.charAt(0).toUpperCase() + w.slice(1).toLowerCase())
      .join(" ");

 
  const handlePhoto = (e) => {
    const file = e.target.files[0];
    if (file) {
      setForm({ ...form, photo: URL.createObjectURL(file) });
    }
  };

  
  const handleSkillChange = (i, value) => {
    const newSkills = [...form.skills];
    newSkills[i] = value;
    setForm({ ...form, skills: newSkills });
  };

  const addSkill = () => {
    setForm({ ...form, skills: [...form.skills, ""] });
  };

  const removeSkill = (i) => {
    setForm({
      ...form,
      skills: form.skills.filter((_, index) => index !== i),
    });
  };

  
  const handleProjectChange = (i, field, value) => {
    const newProj = [...form.projects];
    newProj[i][field] = value;
    setForm({ ...form, projects: newProj });
  };

  const addProject = () => {
    setForm({
      ...form,
      projects: [...form.projects, { title: "", desc: "" }],
    });
  };

  
  const handleEduChange = (i, field, value) => {
    const newEdu = [...form.education];
    newEdu[i][field] = value;
    setForm({ ...form, education: newEdu });
  };

  const addEducation = () => {
    setForm({
      ...form,
      education: [...form.education, { degree: "", college: "", year: "" }],
    });
  };

 
  const handleExpChange = (i, field, value) => {
    const newExp = [...form.experience];
    newExp[i][field] = value;
    setForm({ ...form, experience: newExp });
  };

  const addExperience = () => {
    setForm({
      ...form,
      experience: [...form.experience, { company: "", role: "" }],
    });
  };

  
  const duplicates = [
    ...new Set(
      form.skills.filter((s, i, arr) => s && arr.indexOf(s) !== i)
    ),
  ];

  
  const text = form.summary || "";

  const words = text.trim() ? text.trim().split(/\s+/).length : 0;
  const characters = text.replace(/\s/g, "").length;
  const lettersWithSpaces = text.length;
  const paragraphs = text.split("\n").filter((p) => p.trim() !== "").length;
  const readingTime = Math.ceil(words / 200);

  return (
    <div className="container">

      {/* FORM */}
      <div className="form-container">
        <h2>Resume Builder</h2>

        <input name="name" placeholder="Full Name" onChange={handleChange} />
        <input name="email" placeholder="Email" onChange={handleChange} />
        <input name="phone" placeholder="Phone" onChange={handleChange} />

        <input type="file" onChange={handlePhoto} />

        <textarea
          name="summary"
          placeholder="Summary"
          onChange={handleChange}
        />

        {/* ✅ CAPITALIZATION SUGGESTION */}
        {form.summary && (
          <p className="suggestion">💡 {capitalize(form.summary)}</p>
        )}

        {/* SKILLS */}
        <h3>Skills</h3>
        {form.skills.map((s, i) => (
          <div className="row" key={i}>
            <input
              value={s}
              onChange={(e) => handleSkillChange(i, e.target.value)}
            />
            <button onClick={() => removeSkill(i)}>X</button>
          </div>
        ))}
        <button onClick={addSkill}>+ Add Skill</button>

        {duplicates.length > 0 && (
          <p className="error">
            ⚠ Duplicate skill detected: {duplicates.join(", ")}
          </p>
        )}

        {/* PROJECTS */}
        <h3>Projects</h3>
        {form.projects.map((p, i) => (
          <div key={i}>
            <input
              placeholder="Project Title"
              onChange={(e) =>
                handleProjectChange(i, "title", e.target.value)
              }
            />
            <textarea
              placeholder="Project Description"
              onChange={(e) =>
                handleProjectChange(i, "desc", e.target.value)
              }
            />
          </div>
        ))}
        <button onClick={addProject}>+ Add Project</button>

        {/* EXPERIENCE */}
        <h3>Experience</h3>
        {form.experience.map((e, i) => (
          <div key={i} className="row">
            <input
              placeholder="Company"
              onChange={(ev) =>
                handleExpChange(i, "company", ev.target.value)
              }
            />
            <input
              placeholder="Role"
              onChange={(ev) =>
                handleExpChange(i, "role", ev.target.value)
              }
            />
          </div>
        ))}
        <button onClick={addExperience}>+ Add Experience</button>

        {/* EXTRA */}
        <h3>Strength</h3>
        <input name="strength" onChange={handleChange} />

        <h3>Weakness</h3>
        <input name="weakness" onChange={handleChange} />

        <h3>Hobby</h3>
        <input name="hobby" onChange={handleChange} />

        {/* EDUCATION */}
        <h3>Education</h3>
        {form.education.map((e, i) => (
          <div key={i} className="row">
            <input
              placeholder="Degree"
              onChange={(ev) =>
                handleEduChange(i, "degree", ev.target.value)
              }
            />
            <input
              placeholder="College"
              onChange={(ev) =>
                handleEduChange(i, "college", ev.target.value)
              }
            />
            <input
              placeholder="Year"
              onChange={(ev) =>
                handleEduChange(i, "year", ev.target.value)
              }
            />
          </div>
        ))}
        <button onClick={addEducation}>+ Add Education</button>

        {/* FULL ANALYTICS PANEL */}
        <div className="analytics">
          <h3>Resume Content Analysis</h3>
          <p>Words: {words}</p>
          <p>Characters: {characters}</p>
          <p>Letters (Including Spaces): {lettersWithSpaces}</p>
          <p>Paragraphs: {paragraphs}</p>
          <p>Estimated Reading Time: {readingTime} min</p>

          {words > 700 && (
            <p className="error">
              ⚠ The recommended resume length is under 700 words.
            </p>
          )}
        </div>

        <p className="edited">Last Edited: {lastEdited}</p>
      </div>

      {/* RESUME */}
      <div className="resume-container">

        {/* PAGE 1 */}
        <div className="resume">
          <div className="left">
            {form.photo && <img src={form.photo} className="photo" />}
            <h2>{form.name || "Your Name"}</h2>
            <p>{form.email}</p>
            <p>{form.phone}</p>

            <h3>Skills</h3>
            <ul>
              {form.skills.map((s, i) => (
                <li key={i}>{s}</li>
              ))}
            </ul>
          </div>

          <div className="right">
            <h3>Profile</h3>
            <p>{form.summary}</p>

            <h3>Projects</h3>
            {form.projects.map((p, i) => (
              <div key={i}>
                <strong>{p.title}</strong>
                <p>{p.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* PAGE 2 */}
        <div className="resume page2">
          <div className="right">

            <h3>Education</h3>
            {form.education.map((e, i) => (
              <p key={i}>
                {e.degree} - {e.college} ({e.year})
              </p>
            ))}

            <h3>Experience</h3>
            {form.experience.map((e, i) => (
              <p key={i}>
                {e.role} - {e.company}
              </p>
            ))}

            <h3>Strength</h3>
            <p>{form.strength}</p>

            <h3>Weakness</h3>
            <p>{form.weakness}</p>

            <h3>Hobby</h3>
            <p>{form.hobby}</p>

            <h3>Declaration</h3>
            <p>
              I hereby declare that the above information is true to the best
              of my knowledge.
            </p>

          </div>
        </div>

      </div>
    </div>
  );
}

export default App;