/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import CreateRoom from './pages/CreateRoom';
import FormBuilder from './pages/FormBuilder';
import QuestionBank from './pages/QuestionBank';
import ExamInterface from './pages/ExamInterface';
import Results from './pages/Results';
import JoinRoom from './pages/JoinRoom';

export default function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/room/create" element={<CreateRoom />} />
        <Route path="/room/create/form" element={<FormBuilder />} />
        <Route path="/room/create/questions" element={<QuestionBank />} />
        <Route path="/room/join" element={<JoinRoom />} />
        <Route path="/room/:id/results" element={<Results />} />
        <Route path="/exam/:id" element={<ExamInterface />} />
      </Routes>
    </Router>
  );
}
