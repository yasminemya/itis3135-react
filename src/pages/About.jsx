import { useEffect } from "react";

// About page - same content as about.html on the course site
function About() {
    // update the browser tab title when this page loads
    useEffect(() => {
        document.title = "Yasmine's Yappy Cat | ITIS 3135 | About";
    }, []);

    return (
        <main>
                <h2 className="page-title">About</h2>

                <section className="page-hero">

                    <div className="pixel-label">
                        <span className="dot"></span>{" "}
                        THE COURSE
                    </div>

                    <h3>About ITIS 3135</h3>

                    <p>
                        <em>"A quick look at the course, tools, and projects."</em>
                    </p>

                </section>


                <figure className="mascot-figure">
                    <img src="images/yappy_cat_pixel.png" width="156" height="108"
                        alt="Pixel-art Yappy Cat, an orange cat with a little speech bubble" />
                    <figcaption className="pixel-caption">Yappy Cat, the mascot of this course site.</figcaption>
                </figure>



                <section className="content-panel">

                    <div className="section-number">01</div>

                    <h3>About This Course</h3>

                    <p>
                        This page is built in part to demonstrate work for the Charlotte
                        class ITIS 3135 - Front-End Web Application Development for those
                        sections run by Mr. von Briesen.
                    </p>

                    <p>
                        You can find additional information about this course on the{" "}
                        <a href="https://divonbriesen.github.io/teaching/itis3135/">
                            ITIS 3135 course website
                        </a>.
                    </p>

                    <p>
                        This course seeks to provide students relevant experience in
                        front-end web application development by building multiple
                        websites using a variety of tools and techniques.
                    </p>

                </section>


                <section className="about-grid">

                    <article className="about-card">

                        <div className="card-top">
                            <span>TOOLS</span>
                            <strong>01</strong>
                        </div>

                        <h3>The Tools the Course Uses</h3>

                        <ul>
                            <li>VS Code</li>
                            <li>Emmet within VS Code</li>
                            <li>SFTP via FileZilla</li>
                            <li>Git via GitHub Desktop and GitHub.com</li>
                            <li>Various browser tools</li>
                            <li>The Accumulus Validator</li>
                        </ul>

                    </article>


                    <article className="about-card">

                        <div className="card-top">
                            <span>PROJECTS</span>
                            <strong>02</strong>
                        </div>

                        <h3>The Sites Students Will Build</h3>

                        <ul>
                            <li>A personal home portfolio</li>
                            <li>This course site</li>
                            <li>
                                A design firm site representing a fictitious or
                                aspirational design/consulting firm for the student
                            </li>
                            <li>
                                A Crappy page intended to demonstrate bad web design
                                practices
                            </li>
                            <li>A whimsical product company</li>
                            <li>A student/colleague/peer management tool</li>
                            <li>A client project website</li>
                        </ul>

                    </article>

                </section>


                <section className="course-note">

                    <div className="note-icon">!</div>

                    <div>
                        <h3>Course Note</h3>

                        <p>
                            I will make sure to follow the guidelines, checklists, and
                            rules provided on the ITIS 3135 course website throughout
                            the semester.
                        </p>
                    </div>

                </section>


        </main>
    );
}

export default About;
