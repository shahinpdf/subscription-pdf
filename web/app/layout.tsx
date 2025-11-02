import './globals.css'
import { Vazirmatn } from 'next/font/google'
import Link from 'next/link'

const vazir = Vazirmatn({ subsets: ['arabic'], weight: ['300','400','600','800'] })

export const metadata = {
  title: 'اشتراک الگوهای خیاطی',
  description: 'دانلود PDF الگوهای قابل چاپ با اشتراک امن'
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fa" dir="rtl">
      <body className={vazir.className}>
        <header className="border-b border-neutral-800">
          <div className="container py-4 flex items-center gap-4">
            <Link href="/" className="font-extrabold text-xl">الگو+</Link>
            <nav className="ms-auto flex gap-4 text-sm opacity-90">
              <Link href="/pricing">قیمت‌ها</Link>
              <Link href="/dashboard/files">داشبورد</Link>
              <Link href="/admin/plans">ادمین</Link>
            </nav>
          </div>
        </header>
        <main className="container py-8">{children}</main>
        <footer className="container py-8 opacity-70 text-xs">
          © {new Date().getFullYear()} الگو+. همه حقوق محفوظ است.
        </footer>
      </body>
    </html>
  )
}
