export type ModuleTrack = 'Frontend' | 'Backend' | 'Инструменты';
export type ModuleLevel = 'Базовый' | 'Средний' | 'Продвинутый';

export interface CourseModule {
  id: number;
  title: string;
  track: ModuleTrack;
  hours: number;
  level: ModuleLevel;
  shortDesc: string;
  fullDesc: string;
  topics: string[];
}

export const COURSE_MODULES: CourseModule[] = [
  {
    id: 1,
    title: 'TypeScript и типизация React',
    track: 'Frontend',
    hours: 18,
    level: 'Базовый',
    shortDesc: 'Интерфейсы, union-типы и строгая типизация компонентов.',
    fullDesc: 'Основы строгой типизации в TypeScript и её применение в React-проектах: пропсы, события, состояния и дженерики.',
    topics: ['Интерфейсы и type aliases', 'Union-типы и сужение типов', 'Типизация useState и props'],
  },
  {
    id: 2,
    title: 'Next.js App Router и Layouts',
    track: 'Frontend',
    hours: 24,
    level: 'Средний',
    shortDesc: 'Файловый роутинг, Server и Client Components.',
    fullDesc: 'Архитектура современного Next.js: разделение серверного и клиентского рендера, общие макеты и динамические маршруты.',
    topics: ['Server vs Client Components', 'layout.tsx и template.tsx', 'Динамические маршруты [id]'],
  },
  {
    id: 3,
    title: 'Адаптивная вёрстка на Tailwind CSS',
    track: 'Frontend',
    hours: 16,
    level: 'Базовый',
    shortDesc: 'Mobile-first сетки, состояния hover/focus и тёмная тема.',
    fullDesc: 'Утилитарный подход к стилизации интерфейсов в Next.js с использованием адаптивных брейкпоинтов Tailwind.',
    topics: ['Сетки grid и flex', 'Брейкпоинты sm / md / lg', 'Изоляция стилей и CSS Modules'],
  },
  {
    id: 4,
    title: 'Sequelize ORM и связи таблиц',
    track: 'Backend',
    hours: 22,
    level: 'Средний',
    shortDesc: 'Описание моделей, ассоциации 1:N / M:N и фильтрация.',
    fullDesc: 'Работа с реляционными базами данных из Node.js: создание моделей, внешние ключи, include, where и сортировка.',
    topics: ['Модели и DataTypes', 'hasMany / belongsTo / belongsToMany', 'Фильтрация через Op и order'],
  },
  {
    id: 5,
    title: 'Потоки, файлы и медиа в Node.js',
    track: 'Backend',
    hours: 20,
    level: 'Продвинутый',
    shortDesc: 'Streams, Range-запросы, multer + sharp, PDF и QR.',
    fullDesc: 'Обработка больших файлов без перегрузки памяти, проверка magic bytes при загрузке и генерация отчётов на сервере.',
    topics: ['Readable / Writable Streams', 'Проверка magic bytes и sharp', 'Генерация PDF, Excel и QR'],
  },
  {
    id: 6,
    title: 'Chrome Extensions MV3 и PWA',
    track: 'Инструменты',
    hours: 20,
    level: 'Продвинутый',
    shortDesc: 'Content Scripts, Shadow DOM, Service Worker и IndexedDB.',
    fullDesc: 'Создание браузерных расширений на Manifest V3 и прогрессивных веб-приложений с кэшированием и офлайн-режимом.',
    topics: ['Content Scripts и chrome.storage', 'Изоляция виджетов через Shadow DOM', 'PWA-манифест и стратегии кэша'],
  },
];
