import { getFactLabel } from '../data/translations'

export default function FactList({ facts, onRemoveFact }) {
  if (!facts.length) {
    return (
      <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-5 h-full min-h-[200px] flex flex-col">
        <h3 className="text-sm font-semibold text-primary-600 uppercase tracking-wide mb-3">
          Fatos ativos
        </h3>
        <p className="text-gray-400 text-sm flex-1 flex items-center justify-center">
          Nenhum fato ainda. Adicione fatos acima.
        </p>
      </div>
    )
  }

  return (
    <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-5 h-full flex flex-col">
      <h3 className="text-sm font-semibold text-primary-600 uppercase tracking-wide mb-3">
        Fatos ativos
      </h3>
      <ul className="space-y-2 flex-1 overflow-auto">
        {facts.map((fact, index) => (
          <li
            key={`${fact}-${index}`}
            className="flex items-center justify-between gap-2 py-2 px-3 rounded-lg bg-primary-50 border border-primary-100 group"
          >
            <span className="text-sm font-medium text-primary-800 truncate">
              {getFactLabel(fact)}
            </span>
            <button
              type="button"
              onClick={() => onRemoveFact(index)}
              className="flex-shrink-0 w-7 h-7 rounded-full flex items-center justify-center text-primary-600 hover:bg-primary-200 hover:text-primary-800 transition opacity-70 group-hover:opacity-100"
              aria-label={`Remover ${getFactLabel(fact)}`}
            >
              ×
            </button>
          </li>
        ))}
      </ul>
    </div>
  )
}
