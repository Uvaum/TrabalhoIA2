import { getFactLabel, translateFactString } from '../data/translations'

export default function InferenceDisplay({ onRunInference, conclusions, isRunning }) {
  return (
    <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-5">
      <h3 className="text-sm font-semibold text-primary-600 uppercase tracking-wide mb-3">
        Motor de inferência
      </h3>
      <button
        type="button"
        onClick={onRunInference}
        disabled={isRunning}
        className="w-full py-3 rounded-lg bg-primary-600 text-white font-semibold hover:bg-primary-700 disabled:opacity-50 disabled:cursor-not-allowed transition mb-4"
      >
        {isRunning ? 'Executando...' : 'Executar inferência'}
      </button>
      <div className="min-h-[80px]">
        {conclusions.length === 0 ? (
          <p className="text-gray-400 text-sm">
            Clique em &quot;Executar inferência&quot; para processar os fatos e obter conclusões.
          </p>
        ) : (
          <ul className="space-y-2">
            {conclusions.map((item, index) => (
              <li
                key={item.id ?? index}
                className="py-2 px-3 rounded-lg bg-primary-50 border border-primary-100 text-sm"
              >
                <span className="font-medium text-primary-800">
                  {getFactLabel(item.conclusion)}
                </span>
                {item.justification && (
                  <p className="text-gray-600 mt-1 text-xs">
                    {translateFactString(item.justification)}
                  </p>
                )}
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  )
}
