import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import LaunchesPage from './pages/LaunchesPage';
import LaunchDetailPage from './pages/LaunchDetailPage';
import AnalyticsPage from './pages/AnalyticsPage';
import RocketsPage from './pages/RocketsPage';
import AboutPage from './pages/AboutPage';
import CrewPage from './pages/CrewPage';
import DragonsPage from './pages/DragonsPage';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<LaunchesPage />} />
          <Route path="launch/:id" element={<LaunchDetailPage />} />
          <Route path="analytics" element={<AnalyticsPage />} />
          <Route path="rockets" element={<RocketsPage />} />
          <Route path="dragons" element={<DragonsPage />} />
          <Route path="crew" element={<CrewPage />} />
          <Route path="about" element={<AboutPage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
