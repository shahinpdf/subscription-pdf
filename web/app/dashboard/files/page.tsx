'use client';
import { useEffect, useState } from 'react';

export default function FilesPage() {
  const [files, setFiles] = useState<any[]>([]);
  const [downloading, setDownloading] = useState<string>('');

  useEffect(() => {
    fetch('/api/files').then(r => r.json()).then(setFiles);
  }, []);

  async function getLink(id: string) {
    try {
      setDownloading(id);
      const token = await fetch('/api/files/' + id + '/link', { method: 'POST', credentials: 'include' })
        .then(r => r.json());
      const d = await fetch('/api/files/download', {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({ token: token.token }),
        credentials: 'include'
      }).then(r => r.json());
      window.location.href = d.url;
    } finally {
      setDownloading('');
    }
  }

  return (
    <div className="grid md:grid-cols-2 gap-4">
      {files.map(f => (
        <div className="card" key={f.id}>
          <div className="font-bold">{f.title}</div>
          <button
            disabled={downloading === f.id}
            className="btn mt-4"
            onClick={() => getLink(f.id)}
          >
            {downloading === f.id ? 'در حال آماده‌سازی...' : 'دانلود امن'}
          </button>
        </div>
      ))}
      {files.length === 0 && (
        <div className="opacity-70">فعلاً فایلی موجود نیست.</div>
      )}
    </div>
  );
}
