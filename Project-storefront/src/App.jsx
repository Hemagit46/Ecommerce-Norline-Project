import React from 'react';
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import Contact from './components/Contact';
import Sitemap from './components/Sitemap';


const App = () => (
  <BrowserRouter>
    <Routes>
      <Route path="/" element={<Contact />} />
      <Route path="/sitemap" element={<Sitemap />} />
    </Routes>
  </BrowserRouter>
);

export default App;
