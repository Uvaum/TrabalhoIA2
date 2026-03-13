import { useState } from 'react'
import { SUGGESTED_FACTS } from '../data/suggestedFacts'
import { FACT_LABELS_TO_KEY } from '../data/translations'

function normalizeInput(value) {
  const trimmed = value.trim()
  const byLabel = FACT_LABELS_TO_KEY[trimmed.toLowerCase()]
  return byLabel ?? trimmed
}

export default function FactInput({ onAddFact, disabled }) {
  const [inputValue, setInputValue] = useState('')

  const handleSubmit = (e) => {
    e.preventDefault()
    const key = normalizeInput(inputValue)
    if (key && !disabled) {
      onAddFact(key)
      setInputValue('')
    }
  }

  const handleSelectSuggestion = (factId) => {
    if (!disabled) {
      onAddFact(factId)
    }
  }

  return (
    <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-5">
      <h3 className="text-sm font-semibold text-primary-600 uppercase tracking-wide mb-3">
        Adicionar fato
      </h3>
      <form onSubmit={handleSubmit} className="space-y-3">
        <input
          type="text"
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          placeholder="ex.: Tem penas, Bota ovos"
          className="w-full px-4 py-2.5 rounded-lg border border-gray-300 focus:ring-2 focus:ring-primary-500 focus:border-primary-500 outline-none transition"
          disabled={disabled}
        />
        <button
          type="submit"
          disabled={disabled || !inputValue.trim()}
          className="w-full py-2.5 rounded-lg bg-primary-600 text-white font-medium hover:bg-primary-700 disabled:opacity-50 disabled:cursor-not-allowed transition"
        >
          Adicionar fato
        </button>
      </form>
      <div className="mt-4 pt-4 border-t border-gray-100">
        <p className="text-xs text-gray-500 mb-2">Seleção rápida:</p>
        <div className="flex flex-wrap gap-2">
          {SUGGESTED_FACTS.map(({ id, label }) => (
            <button
              key={id}
              type="button"
              onClick={() => handleSelectSuggestion(id)}
              disabled={disabled}
              className="px-3 py-1.5 text-sm rounded-full bg-primary-50 text-primary-700 hover:bg-primary-100 border border-primary-200 transition disabled:opacity-50"
            >
              {label}
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}
