import { Fragment } from "react";

// Shared footer for every page. Links back to the regular course site are
// full URLs, because the React site lives at a different address.
const COURSE_SITE = "https://webpages.charlotte.edu/ychiboub/itis3135/";

const footerLinks = [
    { label: "CLT Web", url: "https://webpages.charlotte.edu/ychiboub/" },
    { label: "GitHub.io", url: "https://yasminemya.github.io/resumeWeb/" },
    { label: "GitHub", url: "https://github.com/yasminemya" },
    { label: "freeCodeCamp", url: "https://www.freecodecamp.org/yasminemya" },
    { label: "Codecademy", url: "https://www.codecademy.com/profiles/yasminemya" },
    { label: "LinkedIn", url: "https://www.linkedin.com/in/yasmine-chiboub/" }
];

const otherProjects = [
    { label: "Hobby", url: COURSE_SITE + "hobby/index.html" },
    { label: "Crappy Page", url: COURSE_SITE + "stuff/CrApPy%20CaT%20Page%20%F0%9F%A4%AA.htm" },
    { label: "Design Firm", url: COURSE_SITE + "chiboubwebsolutions.com/index.html" },
    { label: "Website Evaluations", url: COURSE_SITE + "website_evaluations.html" },
    { label: "Yappy Cat", url: COURSE_SITE + "yappycat/index.html" }
];

function Footer() {
    return (
        <footer className="site-footer">

            <div className="footer-pixel">
                ■ ■ ■ ■
            </div>

            <p>Chiboub Web Solutions ©2026</p>

            <div className="footer-links">
                {/* link | link | link ... (same markup as the course site) */}
                {footerLinks.map((link, index) => (
                    <Fragment key={link.label}>
                        {index > 0 && <> <span>|</span> </>}
                        <a href={link.url}>{link.label}</a>
                    </Fragment>
                ))}
            </div>

            <nav className="other-nav" aria-label="Other projects">
                {otherProjects.map((link) => (
                    <a key={link.label} href={link.url}>{link.label}</a>
                ))}
            </nav>

            <p className="footer-small">
                Designed by Yasmine Chiboub, Certified in{" "}
                <a
                    href="https://www.freecodecamp.org/certification/yasminemya/responsive-web-design-v9"
                    target="_blank"
                    rel="noopener noreferrer"
                >
                    Responsive Web Design
                </a>
            </p>

        </footer>
    );
}

export default Footer;
