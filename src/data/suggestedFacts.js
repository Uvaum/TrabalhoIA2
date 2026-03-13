import { FACT_LABELS_PT } from './translations'

// Suggested facts for quick selection: English key and Portuguese label for display
export const SUGGESTED_FACTS = Object.entries(FACT_LABELS_PT).map(([id, label]) => ({
  id,
  label,
}))
