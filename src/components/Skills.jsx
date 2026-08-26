const skills = [
  {
    category: 'Frontend',
    items: ['React', 'JavaScript', 'HTML', 'CSS', 'Responsive Design'],
  },
  {
    category: 'Backend',
    items: ['Node.js', 'Express', 'REST API', 'Authentication'],
  },
  {
    category: 'Database',
    items: ['MongoDB', 'PostgreSQL', 'MySQL'],
  },
  {
    category: 'Tools',
    items: ['Git', 'GitHub', 'Docker', 'VS Code', 'Postman'],
  },
];

function Skills() {
  return (
    <section className="section skills" id="skills">
      <div className="container">
        <div className="section-title">
          <span>02 — Skills</span>
          <h2>Tools I work with.</h2>
        </div>

        <div className="skills-grid">
          {skills.map((skill) => (
            <div className="skill-card" key={skill.category}>
              <h3>{skill.category}</h3>

              <div className="skill-list">
                {skill.items.map((item) => (
                  <span key={item}>{item}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Skills;