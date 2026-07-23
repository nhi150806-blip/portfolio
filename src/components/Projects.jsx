function Projects() {

    return (

        <section className="projects" id="projects">

            <h2>Projects</h2>

            <div className="project-container">

                <div className="project-card" data-aos="zoom-in">

                    <img
                        src="https://picsum.photos/500/300"
                        alt="project"
                    />

                    <h3>CO₂ & FDI Research</h3>

                    <p>
                        Panel Data Analysis using Stata
                        to study the impact of FDI
                        on carbon emissions.
                    </p>

                    <div className="buttons">

                        <a href="#">Github</a>

                        <a href="#">PDF</a>

                    </div>

                </div>

                <div className="project-card">

                    <img
                        src="https://picsum.photos/500/301"
                        alt="project"
                    />

                    <h3>Sales Dashboard</h3>

                    <p>

                        Power BI Dashboard
                        for business analysis.

                    </p>

                    <div className="buttons">

                        <a href="#">Github</a>

                        <a href="#">Live Demo</a>

                    </div>

                </div>

            </div>

        </section>

    );

}

export default Projects;