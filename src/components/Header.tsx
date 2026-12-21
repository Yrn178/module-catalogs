import Link from 'next/link';

export default function Header() {
  return (
    <header className="border-b">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
        <span className="font-bold">Каталог модулей</span>
        <nav className="flex gap-4">
          <Link href="/">Главная</Link>
          <Link href="/about">О проекте</Link>
        </nav>
      </div>
    </header>
  );
}