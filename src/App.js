import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
import PortfolioLayout, {
  ContactPage,
  ExperiencePage,
  GalleryPage,
  HackathonsPage,
  LandingPage,
  ProjectsPage,
} from './MainPortfolio';
import ResumeViewer from './components/ResumeViewer';

function App() {
  return (
    <Router>
      <Routes>
        <Route element={<PortfolioLayout />}>
          <Route index element={<LandingPage />} />
          <Route path="projects" element={<ProjectsPage />} />
          <Route path="experience" element={<ExperiencePage />} />
          <Route path="hackathons" element={<HackathonsPage />} />
          <Route path="gallery" element={<GalleryPage />} />
          <Route path="contact" element={<ContactPage />} />
        </Route>
        <Route path="/resume" element={<ResumeViewer />} />
      </Routes>
    </Router>
  );
}

export default App;
