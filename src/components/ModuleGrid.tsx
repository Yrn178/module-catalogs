'use client';

import { useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import { COURSE_MODULES, type ModuleTrack } from '@/data/modules';

type TrackFilter = 'Все' | ModuleTrack;
type SortOrder = 'none' | 'asc' | 'desc';

export default function ModuleGrid() {
  const [query, setQuery] = useState('');
  const [track, setTrack] = useState<TrackFilter>('Все');
  const [sort, setSort] = useState<SortOrder>('none');
  const [onlyFav, setOnlyFav] = useState(false);
  const [fav, setFav] = useState<number[]>([]);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    setFav(JSON.parse(localStorage.getItem('favorites') || '[]'));
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (hydrated) {
      localStorage.setItem('favorites', JSON.stringify(fav));
    }
  }, [fav, hydrated]);

  const toggle = (id: number) =>
    setFav((p) => (p.includes(id) ? p.filter((x) => x !== id) : [...p, id]));

  const list = useMemo(() => {
    const q = query.trim().toLowerCase();
    const r = COURSE_MODULES.filter(
      (m) =>
        (!q || m.title.toLowerCase().includes(q)) &&
        (track === 'Все' || m.track === track) &&
        (!onlyFav || fav.includes(m.id))
    );
    if (sort === 'asc') return [...r].sort((a, b) => a.hours - b.hours);
    if (sort === 'desc') return [...r].sort((a, b) => b.hours - a.hours);
    return r;
  }, [query, track, sort, onlyFav, fav]);

  return (
    <>
      <div className="mb-4 flex flex-wrap gap-2">
        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Поиск по названию"
          className="rounded-lg border px-2 py-1"
        />
        <select
          value={track}
          onChange={(e) => setTrack(e.target.value as TrackFilter)}
          className="rounded-lg border px-2 py-1"
        >
          {['Все', 'Frontend', 'Backend', 'Инструменты'].map((t) => (
            <option key={t}>{t}</option>
          ))}
        </select>
        <select
          value={sort}
          onChange={(e) => setSort(e.target.value as SortOrder)}
          className="rounded-lg border px-2 py-1"
        >
          <option value="none">Без сортировки</option>
          <option value="asc">Часы по возрастанию</option>
          <option value="desc">Часы по убыванию</option>
        </select>
        <label className="flex items-center gap-1 rounded-lg border px-2 py-1">
          <input
            type="checkbox"
            checked={onlyFav}
            onChange={(e) => setOnlyFav(e.target.checked)}
          />
          Только избранное ({fav.length})
        </label>
      </div>

      {list.length === 0 ? (
        <p>Модули не найдены</p>
      ) : (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {list.map((m) => (
            <Link
              key={m.id}
              href={`/modules/${m.id}`}
              className="relative rounded-lg border p-4"
            >
              <button
                onClick={(e) => {
                  e.preventDefault();
                  toggle(m.id);
                }}
                className="absolute right-2 top-2 rounded"
                aria-label="Избранное"
              >
                {fav.includes(m.id) ? '★' : '☆'}
              </button>
              <div className="mb-1 text-sm">{m.track}</div>
              <h3 className="font-bold">{m.title}</h3>
              <p className="text-sm">{m.shortDesc}</p>
              <div className="mt-2 text-sm">
                {m.hours} ч · {m.level}
              </div>
            </Link>
          ))}
        </div>
      )}
    </>
  );
}