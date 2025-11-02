'use client';
import { useEffect, useState } from 'react';

export default function AdminPlans() {
  const [rows, setRows] = useState<any[]>([]);
  const [form, setForm] = useState({ name: '', price: 0, durationDays: 0, active: true });

  useEffect(() => { fetch('/api/plans').then(r => r.json()).then(setRows); }, []);

  async function save() {
    await fetch('/api/plans', { method:'POST', headers: {'content-type':'application/json'}, body: JSON.stringify(form) });
    const fresh = await fetch('/api/plans').then(r=>r.json());
    setRows(fresh);
    setForm({ name: '', price: 0, durationDays: 0, active: true });
  }

  return (
    <div className="grid gap-4">
      <div className="card grid md:grid-cols-4 gap-3">
        <input className="input" placeholder="نام" value={form.name} onChange={e=>setForm({...form,name:e.target.value})} />
        <input className="input" placeholder="قیمت (تومان)" type="number" value={form.price||''} onChange={e=>setForm({...form,price:Number(e.target.value)})} />
        <input className="input" placeholder="مدت (روز)" type="number" value={form.durationDays||''} onChange={e=>setForm({...form,durationDays:Number(e.target.value)})} />
        <button className="btn" onClick={save}>ثبت/ویرایش</button>
      </div>

      <div className="card">
        <table className="table">
          <thead><tr><th>نام</th><th>قیمت</th><th>روز</th><th>وضعیت</th></tr></thead>
        <tbody>
          {rows.map((r:any)=>(
            <tr key={r.id}>
              <td>{r.name}</td>
              <td>{(r.price/10).toLocaleString('fa-IR')} تومان</td>
              <td>{r.durationDays}</td>
              <td>{r.active? 'فعال':'غیرفعال'}</td>
            </tr>
          ))}
        </tbody>
        </table>
      </div>
    </div>
  );
}
