import { BrowserRouter, Routes, Route } from 'react-router-dom';
import App from './App';
import Resume from './pages/Resume';
import Certificate from './pages/Certificate';
import Project from './pages/Projects';
import LinkedIn from './pages/LinkedIn';




function Buttons() {
  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<App />} />
          <Route path="/resume" element={<Resume />} />
          <Route path='/LinkedInPage' element={<LinkedIn />} />
          <Route path="/certificates" element={<Certificate onNavigateHome={function (): void {
            throw new Error('Function not implemented.');
          } } />} />
          <Route path="/projects" element={<Project onNavigateHome={function (): void {
            throw new Error('Function not implemented.');
          } } />} />
        </Routes>
      </BrowserRouter>
    </>
  );
};

export default Buttons;
