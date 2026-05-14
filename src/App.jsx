import React from 'react';
import { Routes, Route } from 'react-router-dom';
import ConsultantsList from './ConsultantsList';
import ConsultantDetails from './ConsultantDetails';

function App() {
  return (
    <div className="container">
      <Routes>
        <Route path="/" element={<ConsultantsList />} />
        <Route path="/consultant/:id" element={<ConsultantDetails />} />
      </Routes>
    </div>
  );
}

export default App;
