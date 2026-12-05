const base = 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons'

/** Koppelt de naam uit `techStack` aan een icoon. Voeg hier nieuwe technieken toe. */
const techIcons: Record<string, string> = {
  Laravel: `${base}/laravel/laravel-original.svg`,
  Blade: `${base}/laravel/laravel-original.svg`,
  PHP: `${base}/php/php-original.svg`,
  MySQL: `${base}/mysql/mysql-original.svg`,
  HTML: `${base}/html5/html5-original.svg`,
  CSS: `${base}/css3/css3-original.svg`,
  JavaScript: `${base}/javascript/javascript-original.svg`,
  TypeScript: `${base}/typescript/typescript-original.svg`,
  React: `${base}/react/react-original.svg`,
  'Next.js': `${base}/nextjs/nextjs-original.svg`,
  'Node.js': `${base}/nodejs/nodejs-original.svg`,
  'Tailwind CSS': `${base}/tailwindcss/tailwindcss-original.svg`,
  Git: `${base}/git/git-original.svg`,
  Python: `${base}/python/python-original.svg`,
  MicroPython: `${base}/python/python-original.svg`,
  PyQt6: `${base}/qt/qt-original.svg`,
  Prisma: `${base}/prisma/prisma-original.svg`,
  PostgreSQL: `${base}/postgresql/postgresql-original.svg`,
}

export function getTechIcon(name: string): string | undefined {
  return techIcons[name]
}
