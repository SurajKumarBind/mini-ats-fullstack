import React, { useEffect, useMemo, useState } from 'react';
import KanbanBoard from './components/KanbanBoard.jsx';
import AnalyticsDashboard from './components/AnalyticsDashboard.jsx';
import { listCandidates, createCandidate } from './api.js';

export default function App(){
  const [candidates, setCandidates] = useState([]);
  const [query, setQuery] = useState('');
  const [role, setRole] = useState('');

  const fetchAll = async () => {
    const data = await listCandidates({ q: query, role });
    setCandidates(data);
  };
  useEffect(()=>{ fetchAll(); }, [query, role]);

  const roles = useMemo(() => Array.from(new Set(candidates.map(c=>c.role))), [candidates]);

  const onAdd = async (e) => {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const body = Object.fromEntries(fd.entries());
    body.yearsOfExperience = Number(body.yearsOfExperience || 0);
    await createCandidate(body);
    e.currentTarget.reset();
    fetchAll();
  };

  return (
    <div className="max-w-7xl mx-auto p-4 space-y-6">
      <header className="flex items-center justify-between">
        <h1 className="text-2xl font-bold">Mini ATS: Job Application Tracker</h1>
        <div className="flex gap-2">
          <input placeholder="Search by name..." className="border rounded px-3 py-2" onChange={e=>setQuery(e.target.value)} />
          <select className="border rounded px-3 py-2" value={role} onChange={e=>setRole(e.target.value)}>
            <option value="">All Roles</option>
            {roles.map(r=>(<option key={r} value={r}>{r}</option>))}
          </select>
        </div>
      </header>

      <section className="card">
        <form onSubmit={onAdd} className="grid grid-cols-1 md:grid-cols-5 gap-3">
          <input name="name" required placeholder="Candidate Name" className="border rounded px-3 py-2" />
          <input name="role" required placeholder="Role (e.g. Frontend Developer)" className="border rounded px-3 py-2" />
          <input name="yearsOfExperience" type="number" min="0" placeholder="Years of Experience" className="border rounded px-3 py-2" />
          <input name="resumeUrl" placeholder="Resume URL" className="border rounded px-3 py-2" />
          <button className="bg-blue-600 text-white rounded px-4 py-2">Add Candidate</button>
        </form>
      </section>

      <KanbanBoard items={candidates} onChanged={fetchAll} />
      <AnalyticsDashboard />

      <footer className="text-sm text-gray-500 text-center">Built with React, Tailwind, Express, MongoDB</footer>
    </div>
  );
}
