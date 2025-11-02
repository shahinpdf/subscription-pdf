'use client';
import { useEffect, useState } from 'react';

export default function Callback() {
  const [msg, setMsg] = useState('در حال تأیید پرداخت...');

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    fetch(`/api/payments/callback?${params.toString()}`)
      .then(r=>r.json())
      .then(d => setMsg(d.ok ? `پرداخت موفق. کد پیگیری: ${d.refId}` : 'پرداخت ناموفق'));
  }, []);

  return <div className="card">{msg}</div>;
}
