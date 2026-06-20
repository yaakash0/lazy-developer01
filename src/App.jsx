import { Routes, Route } from 'react-router-dom';
import MainLayout from './layouts/MainLayout';
import Hero from './components/Hero/Hero';
import Services from './components/Services/Services';

/* ─── Page imports (placeholders for now) ─── */
function Placeholder({ title }) {
  return (
    <main style={{
      minHeight: 'calc(100vh - var(--navbar-height))',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      flexDirection: 'column',
      gap: '0.5rem',
    }}>
      <h1 style={{ fontSize: '2.5rem', color: 'var(--color-black)' }}>{title}</h1>
      <p style={{ color: 'var(--color-text-secondary)' }}>Coming soon</p>
    </main>
  );
}

function HomePage() {
  return (
    <main>
      <Hero />
      <Services />
    </main>
  );
}

export default function App() {
  return (
    <Routes>
      <Route element={<MainLayout />}>
        <Route index element={<HomePage />} />
        <Route path="services"  element={<Placeholder title="Services" />} />
        <Route path="centers"   element={<Placeholder title="Centers" />} />
        <Route path="about"     element={<Placeholder title="About Us" />} />
        <Route path="careers"   element={<Placeholder title="Careers" />} />
        <Route path="events"    element={<Placeholder title="Events" />} />
        <Route path="gallery"   element={<Placeholder title="Gallery" />} />
        <Route path="contact"   element={<Placeholder title="Contact" />} />
        <Route path="*"         element={<Placeholder title="404 — Page Not Found" />} />
      </Route>
    </Routes>
  );
}