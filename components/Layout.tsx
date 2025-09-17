import Link from 'next/link';

export default function Layout({ children }) {
  return (
    <div className="min-h-screen bg-gray-50 text-gray-900">
      <header className="bg-white shadow p-4">
        <nav className="max-w-6xl mx-auto flex justify-between">
          <div className="font-bold text-xl">SkillOnSite</div>
          <ul className="flex gap-4">
            <li><Link href="/">Home</Link></li>
            <li><Link href="/booking">Book</Link></li>
            <li><Link href="/assistant">AI Assistant</Link></li>
            <li><Link href="/login">Login</Link></li>
          </ul>
        </nav>
      </header>
      <main className="max-w-6xl mx-auto p-6">{children}</main>
      <footer className="bg-white text-center p-4 mt-10 shadow-inner">
        &copy; {new Date().getFullYear()} SkillOnSite. All rights reserved.
      </footer>
    </div>
  );
}