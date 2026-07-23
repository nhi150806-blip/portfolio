function Skills() {

  return (

    <section
  className="skills"
  id="skills"
  data-aos="fade-up"
>

      <h2>Skills</h2>

      <div className="skill">

        <p>Python</p>

        <progress value="90" max="100"></progress>

      </div>

      <div className="skill">

        <p>Stata</p>

        <progress value="95" max="100"></progress>

      </div>

      <div className="skill">

        <p>SQL</p>

        <progress value="85" max="100"></progress>

      </div>

      <div className="skill">

        <p>Power BI</p>

        <progress value="80" max="100"></progress>

      </div>

    </section>

  );

}

export default Skills;