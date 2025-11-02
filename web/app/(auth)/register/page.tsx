'use client';
import { useState, useEffect } from 'react';

export default function Register() {
  const [name,setName]=useState('');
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
    const r = await fetch('/api/auth/register',{
      method:'POST',
      headers:{'content-type':'application/json'},
      body: JSON.stringify({ name,email,password,deviceId }),
      credentials:'include'
    });
    const d = await r.json();
    setMsg(d.ok? 'ثبت‌نام موفق' : (d.message || 'خطا'));
  }

  return (
    <div className="card max-w-md mx-auto grid gap-3">
      <input className="input" placeholder="نام" value={name} onChange={e=>setName(e.target.value)} />
      <input className="input" placeholder="ایمیل" value={email} onChange={e=>setEmail(e.target.value)} />
      <input className="input" placeholder="رمز" type="password" value={password} onChange={e=>setPassword(e.target.value)} />
      <button className="btn" onClick={submit}>ثبت‌نام</button>
      <div className="opacity-80 text-sm">{msg}</div>
    </div>
  );
}
