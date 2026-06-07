import React, { useState } from "react"

function App() {
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    university: "",
    degree: "BSc IT",
    objective: "",
    skills: ""
  });

  const [cvData, setCvData] = useState(null);


  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData({
      ...formData,
      [name]: value
    });
  };

  
  const handleSubmit = (e) => {
    e.preventDefault();

    const skillsArray = formData.skills
      .split(",")
      .map((skill) => skill.trim())
      .filter((skill) => skill !== "");

    setCvData({
      ...formData,
      skills: skillsArray
    });
  };

  return (
    <div>
      <h1>CV Builder Application</h1>

      
      <form onSubmit={handleSubmit}>
        <label>Full Name</label>
        <input
          type="text"
          name="fullName"
          value={formData.fullName}
          onChange={handleChange}
          required
        />

        <br/>

        <label>Email</label>
        <input
          type="email"
          name="email"
          value={formData.email}
          onChange={handleChange}
          required
        />
         <br/>

        <label>Phone</label>
        <input
          type="text"
          name="phone"
          value={formData.phone}
          onChange={handleChange}
          required
        />
           <br/>
        <label>University</label>
        <input
          type="text"
          name="university"
          value={formData.university}
          onChange={handleChange}
          required
        />
            <br/>
        <label>Degree</label>
        <select
          name="degree"
          value={formData.degree}
          onChange={handleChange}
        >
          <option>BSc IT</option>
          <option>BSc SE</option>
          <option>BSc CS</option>
        </select>
            <br/>
        <label>Objective</label>
        <textarea
          name="objective"
          rows="4"
          value={formData.objective}
          onChange={handleChange}
        ></textarea>
               <br/>
        <label>Skills </label>
        <input
          type="text"
          name="skills"
          placeholder="React, JavaScript, Python, SQL"
          value={formData.skills}
          onChange={handleChange}
        />
              <br/>
        <button type="submit">Generate CV</button>
      </form>

      
      {cvData && (
        <div className="cv">
          <h2>CURRICULUM VITAE</h2>
          <hr />

          <p>
            <strong>Name:</strong> {cvData.fullName}
          </p>

          <p>
            <strong>Email:</strong> {cvData.email}
          </p>

          <p>
            <strong>Phone:</strong> {cvData.phone}
          </p>

          <p>
            <strong>University:</strong> {cvData.university}
          </p>

          <p>
            <strong>Degree:</strong> {cvData.degree}
          </p>

          <h3>Objective</h3>
          <p>{cvData.objective}</p>

          <h3>Skills</h3>

          
          <ol>
            {cvData.skills.map((skill, index) => (
              <li key={index}>{skill}</li>
            ))}
          </ol>

          <h3>Degree Qualification</h3>

          
          <table border="1" cellPadding="10">
            <thead>
              <tr>
                <th>Qualification</th>
                <th>Institute</th>
                <th>Year</th>
              </tr>
            </thead>

            <tbody>
              <tr>
                <td>{cvData.degree}</td>
                <td>{cvData.university}</td>
                <td>2026</td>
              </tr>
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

export default App;