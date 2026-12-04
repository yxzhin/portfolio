
function Home() {
    return (
        <section id="home" className="home-section">

            <div className="home-content">

                <span className="home-subtitle">
                    WELCOME TO MY PORTFOLIO
                </span>

                <h1>
                    Hi, I'm <span>John Doe</span>
                </h1>

                <h2>Frontend Web Developer</h2>

                <p>
                    I create modern, responsive and user-friendly
                    websites using the latest web technologies.
                    Welcome to my personal portfolio.
                </p>

                <div className="home-buttons">
                    <a href="#projects" className="home-btn-primary">
                        View My Work
                    </a>

                    <a href="#contact" className="home-btn-secondary">
                        Contact Me
                    </a>
                </div>

            </div>

            <div className="home-scroll">
                <span></span>
                SCROLL TO EXPLORE
            </div>

        </section>
    );
}

export default Home;
