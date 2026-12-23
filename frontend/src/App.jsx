/**
 * App.jsx — Root component
 *
 * Sets up all client-side routes using React Router.
 * Navbar and Footer wrap every page.
 *
 * To add a new page:
 *   1. Create the file in src/pages/
 *   2. Import it here
 *   3. Add a <Route> below
 */

import { Routes, Route } from 'react-router-dom';

import Navbar  from './components/layout/Navbar.jsx';
import Footer  from './components/layout/Footer.jsx';

import HomePage      from './pages/HomePage.jsx';
import AboutPage     from './pages/AboutPage.jsx';
import ProjectsPage  from './pages/ProjectsPage.jsx';
import ResumePage    from './pages/ResumePage.jsx';

// Case studies — add more imports here as you create them
// import KarpStudy from './pages/case-studies/KarpStudy.jsx';

function App() {
  return (
    <div className="flex flex-col min-h-screen bg-brand-bg text-brand-text">
      <Navbar />
      <main className="flex-1">
        <Routes>
          <Route path="/"          element={<HomePage />} />
          <Route path="/about"     element={<AboutPage />} />
          <Route path="/projects"  element={<ProjectsPage />} />
          <Route path="/resume"    element={<ResumePage />} />
          {/* Case study routes — uncomment as you create each page */}
          {/* <Route path="/projects/karp" element={<KarpStudy />} /> */}
        </Routes>
      </main>
      <Footer />
    </div>
  );
}

export default App;
