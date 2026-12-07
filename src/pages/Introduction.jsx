import { useEffect } from "react";

// Introduction page - same content as introduction.html on the course site
function Introduction() {
    // update the browser tab title when this page loads
    useEffect(() => {
        document.title = "Yasmine's Yappy Cat | ITIS 3135 | Introduction";
    }, []);

    return (
        <main>
                <h2 className="page-title">Introduction</h2>

                <section className="page-hero">

                    <div className="pixel-label">
                        <span className="dot"></span>{" "}
                        GET TO KNOW ME
                    </div>

                    <h3>Hi, I'm Yasmine.</h3>

                    <p>
                        A little bit about me, my interests, and what I'm working toward.
                    </p>

                </section>


                <section className="profile-layout">

                    <div className="profile-image-card">

                        <div className="image-label">
                            PROFILE
                        </div>

                        <figure>
                            <img
                                src="images/yasminewithcat.jpg"
                                alt="Photo of Yasmine Chiboub with her cat" />

                            <figcaption className="pixel-caption">
                                Working on my computer
                            </figcaption>
                        </figure>

                    </div>


                    <div className="profile-content">

                        <div className="content-block">

                            <span className="mini-number">01</span>

                            <h3>Who I Am</h3>

                            <h4 className="display-name">
                                Yasmine "Yas" Chiboub | Yappy Cat
                            </h4>

                            <p>
                                I am a Computer Science student at UNC Charlotte and
                                part of the Class of 2027. I enjoy learning about
                                technology and programming, and I am interested in
                                building my skills in software development.
                            </p>

                        </div>


                        <div className="content-block">

                            <span className="mini-number">02</span>

                            <h3>My Background</h3>

                            <p>
                                <strong>Personal Background:</strong>{" "}
                                I am from North Carolina and have Moroccan roots. I enjoy
                                photography, spending time with my family and friends,
                                and being involved in student organizations.
                            </p>

                            <p>
                                <strong>Professional Background:</strong>{" "}
                                I have experience working as an instructor and helping
                                students learn technology and programming.
                            </p>

                            <p>
                                <strong>Academic Background:</strong>{" "}
                                Computer Science at UNC Charlotte.
                            </p>

                        </div>


                        <div className="content-block">

                            <span className="mini-number">03</span>

                            <h3>My Work Setup</h3>

                            <p>
                                <strong>Primary Work Computer:</strong>{" "}
                                Windows laptop running Windows 11.
                            </p>

                            <p>
                                <strong>Primary Work Location:</strong>{" "}
                                At home and on campus.
                            </p>

                            <p>
                                <strong>Alternate Computer &amp; Location:</strong>{" "}
                                Desktop computer at home.
                            </p>

                        </div>


                        <div className="content-block">

                            <span className="mini-number">04</span>

                            <h3>Why Computer Science?</h3>

                            <p>
                                I chose Computer Science because I enjoy technology
                                and learning how things work. I am especially interested
                                in web development and software development.
                            </p>

                        </div>


                        <div className="content-block">

                            <span className="mini-number">05</span>

                            <h3>My Goals</h3>

                            <p>
                                One of my goals is to become more comfortable with coding
                                and gain more experience working on real projects. I also
                                want to continue building my skills so I can use them in
                                my future career.
                            </p>

                        </div>

                    </div>

                </section>


                <section className="interest-section">

                    <div className="section-heading">
                        <span className="pixel-line"></span>
                        <h3>My Interests</h3>
                        <span className="pixel-line"></span>
                    </div>

                    <div className="interest-grid">

                        <div className="interest-item">
                            <span>01</span>{" "}
                            Web Development
                        </div>

                        <div className="interest-item">
                            <span>02</span>{" "}
                            Software Development
                        </div>

                        <div className="interest-item">
                            <span>03</span>{" "}
                            Computer Science
                        </div>

                        <div className="interest-item">
                            <span>04</span>{" "}
                            Technology
                        </div>

                        <div className="interest-item">
                            <span>05</span>{" "}
                            Programming
                        </div>

                    </div>

                </section>


                <section className="course-section">

                    <div className="section-heading">
                        <span className="pixel-line"></span>
                        <h3>Courses I'm Taking, &amp; Why</h3>
                        <span className="pixel-line"></span>
                    </div>

                    <ol>

                        <li>
                            <strong>ANTH 1501 - Introduction to Anthropology</strong>
                            <ol>
                                <li>
                                    To learn about different cultures, societies,
                                    and how people live and interact.
                                </li>
                            </ol>
                        </li>

                        <li>
                            <strong>ITCS 3112 - Design and Analysis of Algorithms</strong>
                            <ol>
                                <li>
                                    To improve my problem-solving skills and learn
                                    how algorithms can be designed and analyzed.
                                </li>
                            </ol>
                        </li>

                        <li>
                            <strong>ITIS 3135 - Front-End Web Application Development</strong>
                            <ol>
                                <li>
                                    To learn how to create websites and improve
                                    my web development skills.
                                </li>
                            </ol>
                        </li>

                        <li>
                            <strong>ITIS 3310 - Introduction to Human-Centered Computing</strong>
                            <ol>
                                <li>
                                    To learn how technology can be designed around
                                    people's needs and experiences.
                                </li>
                            </ol>
                        </li>

                        <li>
                            <strong>MATH 2164 - Matrices and Linear Algebra</strong>
                            <ol>
                                <li>
                                    To strengthen my mathematical and problem-solving
                                    skills for computer science.
                                </li>
                            </ol>
                        </li>

                        <li>
                            <strong>WRDS 1103 - Writing and Inquiry in Academic Contexts</strong>
                            <ol>
                                <li>
                                    To improve my academic writing, research, and
                                    communication skills.
                                </li>
                            </ol>
                        </li>

                    </ol>

                </section>


                <section className="quote-section">

                    <div className="section-heading">
                        <span className="pixel-line"></span>
                        <h3>A Quote I Like</h3>
                        <span className="pixel-line"></span>
                    </div>

                    <blockquote title="Fall seven times, stand up eight.">
                        七転び八起き
                    </blockquote>

                    <p className="quote-translation">
                        - Japanese proverb: "Fall seven times, stand up eight."
                    </p>

                </section>


                <section className="fun-section">

                    <h3>A Little More About Me</h3>

                    <p>
                        <strong>Funny/Interesting Item to Remember Me by:</strong>{" "}
                        I am always trying to learn something new, especially when it
                        comes to technology.
                    </p>

                    <p>
                        <strong>I'd Also Like to Share:</strong>{" "}
                        I enjoy learning about technology, but sometimes getting the
                        code to work is the hardest part!
                    </p>

                </section>


                <section className="course-note">

                    <div className="note-icon">!</div>

                    <div>
                        <h3>One More Thing</h3>

                        <p>
                            I understand that this is a public document, and I won't
                            put anything here I wouldn't want anyone to see.{" "}
                            <em>- YC 9/1/2026</em>
                        </p>
                    </div>

                </section>


        </main>
    );
}

export default Introduction;
