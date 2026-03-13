# Sistema Especialista de Identificação de Animais

Interface React (Vite) para um sistema especialista que identifica animais a partir de fatos. A **interface está em português**; **código e identificadores (facts, rules) são em inglês**. Este README é para quem for implementar a **lógica de inferência** ou **conexões com backend**.

---

## Como rodar

```bash
npm install
npm run dev
```

Abre em `http://localhost:5173`. Build: `npm run build`.

---

## Estrutura do projeto

```
src/
├── App.jsx                 # Estado global, orquestração, chamada da inferência
├── main.jsx
├── index.css
├── components/
│   ├── FactInput.jsx        # Entrada e seleção rápida de fatos
│   ├── FactList.jsx         # Sidebar com fatos ativos
│   ├── InferenceDisplay.jsx # Botão "Executar inferência" + lista de conclusões
│   └── ExplanationPanel.jsx # Regras que dispararam (motor de explicação)
└── data/
    ├── rules.json           # Regras (podem vir do backend)
    ├── suggestedFacts.js    # Fatos sugeridos (derivado de translations)
    └── translations.js      # Mapa inglês ↔ português (UI)
```

---

## Arquitetura de estado (App.jsx)

Toda a lógica de estado e inferência está no `App.jsx`. Quem for plugar backend ou motor de inferência real deve trabalhar em cima destes dados:

| Estado        | Tipo                    | Descrição |
|---------------|-------------------------|-----------|
| `facts`       | `string[]`              | Fatos atualmente selecionados (identificadores em inglês, ex.: `"has_feathers"`). |
| `rules`       | `Rule[]`                | Lista de regras. Hoje carregada de `rules.json`; pode vir de API. |
| `conclusions` | `Conclusion[]`          | Resultado da inferência (para exibição e motor de explicação). |
| `firedRules`  | `Rule[]`                | Regras que “dispararam” na última inferência (explicação). |
| `isRunning`   | `boolean`               | Indica se a inferência está em andamento (desabilita inputs). |

- **Adicionar fato:** `handleAddFact(fact: string)` — `fact` deve ser **identificador em inglês** (ex.: `has_feathers`). O `FactInput` já normaliza texto em português para esse identificador quando há entrada no mapa de tradução.
- **Remover fato:** `handleRemoveFact(index: number)`.
- **Executar inferência:** `handleRunInference()`. Hoje chama a função local `runInference(facts, rules)`; aqui é o ponto para **substituir por chamada ao backend** ou motor real.

---

## Formatos de dados

### Regra (`Rule`)

Usado em `rules` e em `firedRules`. Estrutura esperada:

```ts
interface Rule {
  id: string;        // ex.: "rule_1"
  name: string;      // ex.: "Rule 1" (na UI vira "Regra 1")
  condition: string; // uma condição ou "fact1 AND fact2" (sem OR por enquanto)
  conclusion: string;
  description: string; // ex.: "If has_feathers then is_bird"
}
```

- **condition:** fatos separados por ` AND ` (espaços opcionais). Ex.: `"has_feathers"` ou `"has_feathers AND lays_eggs"`. A inferência atual faz `condition.split(/\s+AND\s+/i)` e verifica se todos os fatos estão em `facts`.
- **conclusion:** identificador em inglês (ex.: `is_bird`). Na UI é traduzido via `translations.js`.

Exemplo de `rules.json` (ou payload de API):

```json
[
  {
    "id": "rule_1",
    "name": "Rule 1",
    "condition": "has_feathers",
    "conclusion": "is_bird",
    "description": "If has_feathers then is_bird"
  }
]
```

### Conclusão (`Conclusion`)

Objeto retornado pela inferência e exibido em `InferenceDisplay`:

```ts
interface Conclusion {
  id: string;           // ex.: rule id
  conclusion: string;   // identificador em inglês (ex.: "is_bird")
  justification: string; // ex.: "Rule 1: If has_feathers then is_bird"
}
```

- A UI usa `getFactLabel(conclusion)` e `translateFactString(justification)` para exibir em português.

### Fatos (`facts`)

- Array de **strings**: identificadores em inglês (ex.: `["has_feathers", "lays_eggs"]`).
- Não usar espaços; preferir `snake_case` para compatibilidade com `condition` e com o mapa de tradução.

---

## Onde conectar a lógica / backend

### 1. Motor de inferência (substituir `runInference`)

Hoje a inferência é feita em `App.jsx` pela função local:

```js
function runInference(facts, rules) {
  // ...
  return { conclusions, firedRules }
}
```

**Para usar backend:**

- Em `handleRunInference`, em vez de chamar `runInference(facts, rules)`:
  - Enviar `facts` (e, se quiser, `rules` ou só um sessionId) para a API.
  - Receber do backend um payload no formato:
    - `conclusions`: array de `Conclusion`
    - `firedRules`: array de `Rule`
- Manter o mesmo formato de `Conclusion` e `Rule` para que `InferenceDisplay` e `ExplanationPanel` continuem funcionando sem mudança.

Exemplo de contrato esperado da API (adaptável):

```json
{
  "conclusions": [
    {
      "id": "rule_1",
      "conclusion": "is_bird",
      "justification": "Rule 1: If has_feathers then is_bird"
    }
  ],
  "firedRules": [
    {
      "id": "rule_1",
      "name": "Rule 1",
      "condition": "has_feathers",
      "conclusion": "is_bird",
      "description": "If has_feathers then is_bird"
    }
  ]
}
```

### 2. Carregar regras da API

- Hoje: `const [rules] = useState(rulesData)` com `rulesData` de `import rulesData from './data/rules.json'`.
- Para regras dinâmicas: usar `useEffect` para buscar da API e `setRules(response)`. Garantir que cada item do array siga o tipo `Rule` acima (principalmente `condition` com ` AND ` se a sua inferência no backend usar o mesmo padrão).

### 3. Tratamento de erro e loading

- `isRunning` já desabilita o botão e o `FactInput` durante a inferência.
- Ao integrar com API, usar `try/catch`, tratar erro (ex.: toast ou mensagem no `InferenceDisplay`) e em todo caso chamar `setIsRunning(false)` no `finally`.

---

## Tradução (UI em português)

Arquivo: `src/data/translations.js`.

- **FACT_LABELS_PT:** mapa `identificador (inglês) → rótulo (português)`.
- **getFactLabel(key):** retorna o rótulo em português para um fato/conclusão; se não existir, devolve o `key`.
- **translateFactString(str):** substitui na string identificadores conhecidos, "Rule N", "If", "then", "and" por equivalentes em português.

**Ao adicionar novos fatos ou conclusões:**

1. Incluir o identificador (inglês) e o rótulo em português em `FACT_LABELS_PT` em `translations.js`.
2. Os botões de seleção rápida em `FactInput` são gerados a partir desse mapa (via `suggestedFacts.js`), então novos fatos passam a aparecer na seleção rápida automaticamente.

**Ao adicionar novas regras (ex.: Rule 7, 8…):** a tradução "Rule N" → "Regra N" em `translateFactString` já cobre até N=10; se precisar de mais, aumentar o loop em `translateFactString`.

---

## Componentes e props

| Componente         | Props | Observação |
|-------------------|-------|------------|
| `FactInput`       | `onAddFact(fact: string)`, `disabled?: boolean` | `fact` em inglês. |
| `FactList`        | `facts: string[]`, `onRemoveFact(index: number)` | Exibe fatos traduzidos. |
| `InferenceDisplay`| `onRunInference()`, `conclusions: Conclusion[]`, `isRunning: boolean` | Exibe conclusões e justificativas traduzidas. |
| `ExplanationPanel`| `firedRules: Rule[]` | Exibe regras disparadas em português. |

---

## Resumo para integração

1. **Inferência:** trocar a chamada a `runInference(facts, rules)` em `handleRunInference` por uma requisição à sua API; manter o formato de resposta `{ conclusions, firedRules }`.
2. **Regras:** opcionalmente carregar `rules` da API no lugar de `rules.json`.
3. **Novos fatos/conclusões:** adicionar entradas em `FACT_LABELS_PT` em `src/data/translations.js`.
4. **Erros/loading:** usar `isRunning` e tratar falhas da API para manter a UI consistente.

Com isso, a lógica ou o backend podem ser plugados sem alterar a estrutura dos componentes, desde que os formatos de `facts`, `rules`, `conclusions` e `firedRules` sejam respeitados.
