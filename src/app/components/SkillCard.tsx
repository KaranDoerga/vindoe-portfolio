type SkillCardProps = {
  name: string
  category?: string
  icon?: string
}

export default function SkillCard({ name, category, icon }: SkillCardProps) {
  return (
    <div className="group rounded-lg border border-gray-200 bg-gray-50 p-4 transition-all hover:border-red-600 hover:shadow-md dark:border-gray-800 dark:bg-gray-900">
      <div className="flex flex-col items-center text-center">
        {icon && (
          // Donkere logo's (zoals Next.js en Prisma) blijven zo leesbaar in de donkere modus
          <span className="mb-3 box-content flex h-10 w-10 items-center justify-center rounded-lg dark:bg-gray-100 dark:p-1">
            <img
              src={icon}
              alt={`${name} logo`}
              className="h-full w-full object-contain"
            />
          </span>
        )}
        <h3 className="font-semibold text-gray-900 dark:text-gray-100">{name}</h3>
        {category && (
          <p className="mt-1 text-xs text-gray-500">{category}</p>
        )}
      </div>
    </div>
  )
}
