function Projects({ projects }) {
    return (
        <section id="projects" className="projects-section">

            <div className="projects-container">

                <div className="projects-heading">

                    <span>MY RECENT WORK</span>

                    <h2>
                        Featured <span>Projects</span>
                    </h2>

                    <p>
                        Here are some of the projects I have
                        developed using modern web technologies.
                    </p>

                </div>

                <div className="projects-grid">

                    {projects.map((project) => (
                        <div className="project-card" key={project.id}>

                            <div className="project-image">
                                <img
                                    src={project.image}
                                    alt={project.title}
                                />
                            </div>

                            <div className="project-content">

                                <h3>{project.title}</h3>

                                <p>{project.description}</p>

                                <a
                                    href={project.url}
                                    target="_blank"
                                    rel="noreferrer"
                                >
                                    View Website ↗
                                </a>

                            </div>

                        </div>
                    ))}

                </div>

            </div>

        </section>
    );
}

export default Projects;
