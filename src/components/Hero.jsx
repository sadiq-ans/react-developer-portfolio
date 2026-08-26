function Hero() {
    return (
        <section className="hero" id="home">
            <div className="container hero-container">
                <div className="hero-content">
                    <p className="hero-eyebrow">
                        Full-Stack Developer
                    </p>

                    <h1>
                        Building digital
                        <span> experiences </span>
                        that matter.
                    </h1>

                    <p className="hero-description">
                        I build modern, scalable and user-focused web applications
                        using React, Node.js and modern web technologies.
                    </p>

                    <div className="hero-actions">
                        <a href="#projects" className="button button-primary">
                            View My Work
                        </a>

                        <a href="#contact" className="button button-secondary">
                            Contact Me
                        </a>
                    </div>

                    <div className="hero-socials">
                        <a href="https://github.com" target="_blank" rel="noreferrer">
                            GitHub
                        </a>

                        <a href="https://linkedin.com" target="_blank" rel="noreferrer">
                            LinkedIn
                        </a>

                        <a href="mailto:hello@example.com">
                            Email
                        </a>
                    </div>
                </div>

                <div className="hero-visual">
                    <div className="hero-card">
                        <div className="hero-card-top">
                            <span></span>
                            <span></span>
                            <span></span>
                        </div>

                        <div className="code-line">
                            <span className="code-keyword">const</span>{" "}
                            developer = {"{"}
                        </div>

                        <div className="code-line code-indent">
                            name: <span className="code-string">'Your Name'</span>,
                        </div>

                        <div className="code-line code-indent">
                            role: <span className="code-string">'Full-Stack Developer'</span>,
                        </div>

                        <div className="code-line code-indent">
                            passion: <span className="code-string">'Building'</span>
                        </div>

                        <div className="code-line">
                            {"};"}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}

export default Hero;