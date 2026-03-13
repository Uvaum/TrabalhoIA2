import { useState } from 'react'
import FactInput from './components/FactInput'
import FactList from './components/FactList'
import InferenceDisplay from './components/InferenceDisplay'
import ExplanationPanel from './components/ExplanationPanel'
import rulesData from './data/rules.json'

// Simulated inference: match facts to rules and build conclusions with justification
function runInference(facts, rules) {
  const firedRules = []
  const conclusionsMap = new Map()

  for (const rule of rules) {
    const conditions = rule.condition.split(/\s+AND\s+/i).map((c) => c.trim())
    const allMatch = conditions.every((cond) => facts.includes(cond))
    if (allMatch) {
      firedRules.push(rule)
      if (!conclusionsMap.has(rule.conclusion)) {
        conclusionsMap.set(rule.conclusion, {
          id: rule.id,
          conclusion: rule.conclusion,
          justification: `${rule.name}: ${rule.description}`,
        })
      }
    }
  }

  const conclusions = Array.from(conclusionsMap.values())
  return { conclusions, firedRules }
}

export default function App() {
  const [facts, setFacts] = useState([])
  const [rules] = useState(rulesData)
  const [conclusions, setConclusions] = useState([])
  const [firedRules, setFiredRules] = useState([])
  const [isRunning, setIsRunning] = useState(false)

  const handleAddFact = (fact) => {
    if (facts.includes(fact)) return
    setFacts((prev) => [...prev, fact])
  }

  const handleRemoveFact = (index) => {
    setFacts((prev) => prev.filter((_, i) => i !== index))
  }

  const handleRunInference = () => {
    setIsRunning(true)
    setConclusions([])
    setFiredRules([])
    // Simulate processing delay
    setTimeout(() => {
      const { conclusions: newConclusions, firedRules: newFiredRules } =
        runInference(facts, rules)
      setConclusions(newConclusions)
      setFiredRules(newFiredRules)
      setIsRunning(false)
    }, 600)
  }

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      {/* Header - Dashboard style */}
      <header className="bg-white border-b border-gray-200 shadow-sm sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <h1 className="text-xl font-bold text-primary-600">
            Sistema Especialista de Identificação de Animais
          </h1>
          <p className="text-sm text-gray-500 mt-0.5">
            Identificação de animais por fatos
          </p>
        </div>
      </header>

      {/* Main layout: sidebar + content */}
      <div className="flex-1 flex max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6 gap-6">
        {/* Sidebar - Active facts */}
        <aside className="w-64 flex-shrink-0">
          <FactList facts={facts} onRemoveFact={handleRemoveFact} />
        </aside>

        {/* Main content */}
        <main className="flex-1 min-w-0 space-y-6">
          <section>
            <FactInput onAddFact={handleAddFact} disabled={isRunning} />
          </section>
          <section>
            <InferenceDisplay
              onRunInference={handleRunInference}
              conclusions={conclusions}
              isRunning={isRunning}
            />
          </section>
          <section>
            <ExplanationPanel firedRules={firedRules} />
          </section>
        </main>
      </div>
    </div>
  )
}
