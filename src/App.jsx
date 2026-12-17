import { Link, Route, Routes } from 'react-router-dom';
import CarListPage from './pages/CarListPage';
import CarDetailPage from './pages/CarDetailPage';

export default function App() {
  return (
    <>
      <header className="header">
        <Link to="/">Auto noma</Link>
      </header>
      <main className="container">
        <Routes>
          <Route path="/" element={<CarListPage />} />
          <Route path="/cars/:id" element={<CarDetailPage />} />
          <Route path="*" element={<p>Lapa nav atrasta.</p>} />
        </Routes>
      </main>
    </>
  );
}