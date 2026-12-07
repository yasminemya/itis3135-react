import { useEffect, useRef } from "react";
import { Link } from "react-router-dom";

// Home page - same content as index.html on the course site
function Home() {
    // update the browser tab title when this page loads
    useEffect(() => {
        document.title = "Yasmine's Yappy Cat | ITIS 3135 | Home";
    }, []);

    // the HTML/CSS/JS tags float a little toward the mouse (same as scripts/script.js)
    const sceneRef = useRef(null);

    function moveTags(event) {
        const scene = sceneRef.current;
        const rect = scene.getBoundingClientRect();
        const moveX = ((event.clientX - rect.left) / rect.width - 0.5) * 8;
        const moveY = ((event.clientY - rect.top) / rect.height - 0.5) * 8;
        scene.querySelectorAll(".floating-tag").forEach((tag, index) => {
            const multiplier = index + 1;
            tag.style.transform = `translate(${moveX * multiplier}px, ${moveY * multiplier}px)`;
        });
    }

    function resetTags() {
        sceneRef.current.querySelectorAll(".floating-tag").forEach((tag) => {
            tag.style.transform = "translate(0, 0)";
        });
    }

    return (
        <main>
            <h2 className="page-title">Home</h2>

            <section className="hero">

                <div className="hero-text">

                    <div className="pixel-label">
                        <span className="dot"></span>{" "}
                        WELCOME TO MY SITE
                    </div>

                    <h3>
                        Building Things{" "}
                        <span>One Pixel</span>{" "}
                        at a Time.
                    </h3>

                    <p>
                        Welcome to my ITIS 3135 website. I'm Yasmine Chiboub,
                        a Computer Science student at UNC Charlotte.
                    </p>

                    <div className="hero-buttons">
                        <Link className="pixel-button primary" to="/introduction">
                            Meet Me →
                        </Link>

                        <Link className="pixel-button secondary" to="/about">
                            About This Site
                        </Link>
                    </div>

                </div>

                <div className="pixel-scene" ref={sceneRef} onMouseMove={moveTags} onMouseLeave={resetTags}>

                    <div className="scene-window">

                        <div className="window-bar">
                            <span></span>
                            <span></span>
                            <span></span>
                        </div>

                        <div className="scene-screen">

                            <div className="cloud cloud-one"></div>
                            <div className="cloud cloud-two"></div>

                            <div className="sun"></div>

                            <div className="pixel-computer">
                                <div className="monitor">
                                    <div className="screen-code">
                                        <span></span>
                                        <span></span>
                                        <span></span>
                                    </div>
                                </div>

                                <div className="computer-stand"></div>
                                <div className="keyboard"></div>
                            </div>

                            <div className="pixel-character">
                                <div className="head"></div>
                                <div className="body"></div>
                                <div className="leg left"></div>
                                <div className="leg right"></div>
                            </div>

                            <div className="floor"></div>

                        </div>

                    </div>

                    <div className="floating-tag tag-one">HTML</div>
                    <div className="floating-tag tag-two">CSS</div>
                    <div className="floating-tag tag-three">JS</div>

                </div>

            </section>


            <figure className="mascot-figure">
                <img src="images/yappy_cat_pixel.png" width="156" height="108"
                        alt="Pixel-art Yappy Cat, an orange cat with a little speech bubble" />
                <figcaption className="pixel-caption">Meet Yappy Cat, my mascot.</figcaption>
            </figure>

            <section className="intro-cards">

                <article className="info-card">
                    <div className="card-icon">01</div>

                    <h3>Course Work</h3>

                    <p>
                        This website is part of my work for ITIS 3135 -
                        Front-End Web Application Development.
                    </p>

                    <Link to="/about">Explore →</Link>
                </article>

                <article className="info-card featured">
                    <div className="card-icon">02</div>

                    <h3>About Me</h3>

                    <p>
                        Learn more about me, my Computer Science interests,
                        and what I want to build in the future.
                    </p>

                    <Link to="/introduction">Learn More →</Link>
                </article>

                <article className="info-card">
                    <div className="card-icon">03</div>

                    <h3>Course Contract</h3>

                    <p>
                        My course contract and agreement for Fall 2026
                        are available here.
                    </p>

                    <Link to="/contract">View Contract →</Link>
                </article>

            </section>
        </main>
    );
}

export default Home;
