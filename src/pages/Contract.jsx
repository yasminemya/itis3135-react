import { useEffect } from "react";

// Contract page - same content as contract.html on the course site
function Contract() {
    // update the browser tab title when this page loads
    useEffect(() => {
        document.title = "Yasmine's Yappy Cat | ITIS 3135 | Course Contract";
    }, []);

    return (
        <main>
                <h2 className="page-title">Course Contract</h2>

                <section className="page-hero">

                    <div className="pixel-label">
                        <span className="dot"></span>{" "}
                        COURSE DOCUMENT
                    </div>

                    <h3>Course Contract</h3>

                    <p>
                        <em>"My agreement for ITIS 3135 - Front-End Web App Development."</em>
                    </p>

                </section>


                <figure className="mascot-figure">
                    <img src="images/yappy_cat_pixel.png" width="156" height="108"
                        alt="Pixel-art Yappy Cat, an orange cat with a little speech bubble" />
                    <figcaption className="pixel-caption">Yappy Cat, witness to this contract.</figcaption>
                </figure>



                <section className="content-panel">

                    <div className="section-number">01</div>

                    <h3>My Agreement</h3>

                    <p>
                        I, Yasmine Chiboub, agree to abide by the terms of the course
                        contract in Fall 2026, ITIS 3135, Front-End Web App Development
                        with my instructor, Professor D.I. von Briesen.
                    </p>

                    <p>
                        I understand that all work that I do on publicly available online
                        tools will be available to the world and will not put information
                        there that is inappropriate for schoolwork, or that I wish to keep
                        private.
                    </p>

                    <p>
                        I also understand that it is my work that counts for attendance,
                        not logins or showing up for class.
                    </p>

                    <p>
                        As such, failure to turn in assignments may show as absences.
                        I also understand that given the structure and content of this
                        class it is possible to find many examples online or even view
                        my classmates' code directly.
                    </p>

                    <p>
                        I swear that I will only use these resources to learn and will
                        not cut and paste code except where I have properly given credit
                        and never from my classmates.
                    </p>

                </section>


                <section className="signature-box">

                    <div>
                        <span>Signed</span>
                        <strong>Yasmine Chiboub</strong>
                    </div>

                    <div>
                        <span>Date</span>
                        <strong>October 1, 2026</strong>
                    </div>

                </section>


        </main>
    );
}

export default Contract;
