function About() {
    return (
        <section id="about" className="about-section">

            <div className="about-container">

                <div className="about-content">

                    <span className="section-subtitle">
                        GET TO KNOW ME
                    </span>

                    <h2>
                        About <span>Me</span>
                    </h2>

                    <h3>I'm a passionate Web Developer</h3>

                    <p>
                        Lorem ipsum dolor sit amet, consectetur
                        adipiscing elit. I enjoy creating modern,
                        responsive and user-friendly websites.
                    </p>

                    <p>
                        My goal is to combine creativity and technology
                        to build digital experiences that are visually
                        attractive and functional.
                    </p>

                    <div className="about-info">

                        <div>
                            <h4>02+</h4>
                            <span>Years Experience</span>
                        </div>

                        <div>
                            <h4>15+</h4>
                            <span>Completed Projects</span>
                        </div>

                        <div>
                            <h4>10+</h4>
                            <span>Technologies</span>
                        </div>

                    </div>

                    <a href="#projects" className="about-button">
                        Explore My Work ↗
                    </a>

                </div>

                <div className="about-image">
                    <img
                        src="https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=800"
                        alt="Profile"
                    />
                </div>

            </div>

        </section>
    );
}

export default About;
