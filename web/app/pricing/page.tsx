'use client';
import axios from 'axios';

const plans = [
  { id: 'weekly', name: 'هفتگی', price: 50000, durationDays: 7 },
  { id: 'monthly', name: 'ماهانه', price: 120000, durationDays: 30 },
  { id: 'yearly', name: 'سالانه', price: 1000000, durationDays: 365 },
];

export default function Pricing() {
  async function buy(p: any) {
    const { data } = await axios.post('/api/payments/request', { planId: p.id, amount: p.price * 10 }, { withCredentials: true });
    window.location.href = data.startPayUrl;
  }
  return (
    <div className="grid md:grid-cols-3 gap-6">
      {plans.map(p => (
        <div key={p.id} className="card">
          <div className="text-xl font-bold mb-2">{p.name}</div>
          <div className="text-3xl font-extrabold mb-4">
            {p.price.toLocaleString('fa-IR')} تومان
          </div>
          <button className="btn w-full" onClick={() => buy(p)}>خرید</button>
        </div>
      ))}
    </div>
  );
}
