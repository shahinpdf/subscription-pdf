'use client';
import { useState, useEffect } from 'react';

export default function Login() {
  const [email,setEmail]=useState('');
  const [password,setPassword]=useState('');
  const [deviceId,setDeviceId]=useState('');
  const [msg,setMsg]=useState('');

  useEffect(()=>{
    let id = localStorage.getItem('deviceId');
    if(!id){ id = crypto.randomUUID(); localStorage.setItem('deviceId', id); }
    setDeviceId(id!);
  },[]);

  async function submit(){
    const r = await fetch('/api/auth/login',{
      method:'POST',
      headers:{'content-type':'application/json'},
      body: JSON.stringify({ email,password,deviceId }),
      credentials:'include'
    });
    const d = await r.json();
    setMsg(d.ok? 'ورود موفق' : (d.message || 'خطا'));
  }

  return (
    <div className="card max-w-md mx-auto grid gap-3">
      <input className="input" placeholder="ایمیل" value={email} onChange={e=>setEmail(e.target.value)} />
      <input className="input" placeholder="رمز" type="password" value={password} onChange={e=>setPassword(e.target.value)} />
      <button className="btn" onClick={submit}>ورود</button>
      <div className="opacity-80 text-sm">{msg}</div>
    </div>
  );
}
