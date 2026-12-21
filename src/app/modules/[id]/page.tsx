import Link from 'next/link';
import { COURSE_MODULES } from '@/data/modules';

export default async function ModulePage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const m = COURSE_MODULES.find((x) => x.id === Number(id));

  if (!m) {
    return (
      <div>
        <h1 className="mb-2 text-xl font-bold">Модуль не найден</h1>
        <p className="mb-4">Модуль с ID {id} не существует.</p>
        <Link href="/" className="inline-block rounded-lg border px-2 py-1">
          ← Назад к каталогу
        </Link>
      </div>
    );
  }

  return (
    <div>
      <Link href="/" className="inline-block rounded-lg border px-2 py-1">
        ← Назад к каталогу
      </Link>
      <h1 className="mb-2 mt-3 text-xl font-bold">{m.title}</h1>
      <p className="text-sm">
        {m.track} · {m.level} · {m.hours} ч
      </p>
      <p className="mt-2">{m.fullDesc}</p>
      <ul className="mt-3 list-disc pl-5">
        {m.topics.map((t) => (
          <li key={t}>{t}</li>
        ))}
      </ul>
    </div>
  );
}