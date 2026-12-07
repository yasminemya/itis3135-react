import { HashRouter, Routes, Route, useLocation } from "react-router-dom";
import { useEffect } from "react";
import Header from "./components/Header.jsx";
import Footer from "./components/Footer.jsx";
import Home from "./pages/Home.jsx";
import Contract from "./pages/Contract.jsx";
import Introduction from "./pages/Introduction.jsx";
import About from "./pages/About.jsx";

// start each new page at the top, like a normal page load
function ScrollToTop() {
    const { pathname } = useLocation();
    useEffect(() => {
        window.scrollTo(0, 0);
    }, [pathname]);
    return null;
}

// HashRouter (#/contract) works on any static host - Vercel, GitHub Pages
// or the CLT webspace - without special server settings.
function App() {
    return (
        <HashRouter>
            <ScrollToTop />

            {/* decorative floating pixels behind the page */}
            <div className="pixel-background">
                <span></span>
                <span></span>
                <span></span>
                <span></span>
                <span></span>
            </div>

            <Header />

            <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/contract" element={<Contract />} />
                <Route path="/introduction" element={<Introduction />} />
                <Route path="/about" element={<About />} />
                <Route path="*" element={<Home />} />
            </Routes>

            <Footer />
        </HashRouter>
    );
}

export default App;
