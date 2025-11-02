import Link from 'next/link';

export default function Home() {
  return (
    <div className="grid md:grid-cols-2 gap-8 items-center">
      <div className="space-y-4">
        <h1 className="text-3xl md:text-5xl font-extrabold">
          الگوهای خیاطی قابل چاپ، با اشتراک امن
        </h1>
        <p className="opacity-80">
          با پرداخت هفتگی، ماهانه یا سالانه به صدها الگوی PDF با واترمارک شخصی دسترسی بگیرید.
        </p>
        <div className="flex gap-3">
          <Link className="btn" href="/pricing">شروع اشتراک</Link>
          <Link className="btn bg-neutral-800 hover:bg-neutral-700" href="/dashboard/files">
            مشاهده فایل‌ها
          </Link>
        </div>
      </div>
      <div className="card">
        <h3 className="font-bold mb-2">ویژگی‌ها</h3>
        <ul className="list-disc pe-6 opacity-90 text-sm space-y-1">
          <li>دانلود از لینک امضاشده ۵ دقیقه‌ای</li>
          <li>واترمارک نام و ایمیل روی PDF</li>
          <li>محدودیت یک نشست و ۲ دستگاه مورد اعتماد</li>
          <li>لینک یک‌بارمصرف + Rate limit دانلود</li>
        </ul>
      </div>
    </div>
  );
}
