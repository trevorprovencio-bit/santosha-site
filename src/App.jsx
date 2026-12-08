import { BrowserRouter, Route, Routes } from 'react-router-dom';
import Layout from './Layout.jsx';
import Home from './pages/Home.jsx';
import CookingClasses from './pages/CookingClasses.jsx';
import Catering from './pages/Catering.jsx';
import Events from './pages/Events.jsx';
import Cookbook from './pages/Cookbook.jsx';
import About from './pages/About.jsx';
import Contact from './pages/Contact.jsx';
import ThankYou from './pages/ThankYou.jsx';
import NotFound from './pages/NotFound.jsx';

/* Paths match src/pages.js. Add a page in both places. */
export default function App() {
  return (
    <BrowserRouter basename={import.meta.env.BASE_URL}>
      <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<Home />} />
          <Route path="/cooking-classes/" element={<CookingClasses />} />
          <Route path="/catering/" element={<Catering />} />
          <Route path="/events/" element={<Events />} />
          <Route path="/cookbook/" element={<Cookbook />} />
          <Route path="/about/" element={<About />} />
          <Route path="/contact/" element={<Contact />} />
          <Route path="/thank-you/" element={<ThankYou />} />
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
