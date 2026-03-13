import { translateFactString } from '../data/translations'

function getRuleNamePt(rule) {
  const n = rule.name?.replace(/^Rule\s*/i, '') || ''
  return n ? `Regra ${n}` : rule.name
}

export default function ExplanationPanel({ firedRules }) {
  if (!firedRules.length) {
    return (
      <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-5">
        <h3 className="text-sm font-semibold text-primary-600 uppercase tracking-wide mb-3">
          Explicação
        </h3>
        <p className="text-gray-400 text-sm">
          As regras aplicadas aparecerão aqui após executar a inferência.
        </p>
      </div>
    )
  }

  return (
    <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-5">
      <h3 className="text-sm font-semibold text-primary-600 uppercase tracking-wide mb-3">
        Explicação
      </h3>
      <p className="text-gray-500 text-xs mb-3">
        Quais regras foram aplicadas (ex.: Regra 1 disparou: Se tem penas → é ave):
      </p>
      <ul className="space-y-2">
        {firedRules.map((rule) => (
          <li
            key={rule.id}
            className="py-2 px-3 rounded-lg bg-primary-50 border border-primary-100 text-sm"
          >
            <span className="font-medium text-primary-700">
              {getRuleNamePt(rule)} disparou:
            </span>{' '}
            <span className="text-gray-700">
              {translateFactString(rule.description)}
            </span>
            <span className="text-primary-600">
              {' → '}
              {translateFactString(rule.conclusion)}
            </span>
          </li>
        ))}
      </ul>
    </div>
  )
}
