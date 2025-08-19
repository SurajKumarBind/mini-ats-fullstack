import React, { useEffect, useState } from 'react';
import { analytics } from '../api.js';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, PieChart, Pie, Cell, ResponsiveContainer } from 'recharts';

export default function AnalyticsDashboard(){
  const [data, setData] = useState({ byStatus: {}, byRole: [], avgExperience: 0 });
  const load = async () => setData(await analytics());
  useEffect(()=>{ load(); }, []);

  const statusData = Object.entries(data.byStatus).map(([k,v])=> ({ status: k, count: v }));

  return (
    <section className="grid grid-cols-1 md:grid-cols-3 gap-4">
      <div className="card">
        <div className="text-sm text-gray-500">Average Experience</div>
        <div className="text-3xl font-bold">{data.avgExperience.toFixed(1)} yrs</div>
      </div>

      <div className="card md:col-span-2">
        <h3 className="font-semibold mb-2">Candidates by Stage</h3>
        <div className="h-64">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={statusData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="status" />
              <YAxis allowDecimals={false} />
              <Tooltip />
              <Bar dataKey="count" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="card md:col-span-3">
        <h3 className="font-semibold mb-2">Breakdown by Role</h3>
        <div className="h-72">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={data.byRole}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="role" />
              <YAxis allowDecimals={false} />
              <Tooltip />
              <Bar dataKey="count" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </section>
  );
}
