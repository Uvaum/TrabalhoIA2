// English key -> Portuguese label (for display)
export const FACT_LABELS_PT = {
  has_feathers: 'Tem penas',
  lays_eggs: 'Bota ovos',
  has_fur: 'Tem pelos',
  has_scales: 'Tem escamas',
  lives_in_water: 'Vive na água',
  is_bird: 'É ave',
  is_oviparous: 'É ovíparo',
  is_mammal: 'É mamífero',
  is_reptile_or_fish: 'É réptil ou peixe',
  is_aquatic: 'É aquático',
}

// Portuguese label -> English key (for input normalization)
export const FACT_LABELS_TO_KEY = Object.fromEntries(
  Object.entries(FACT_LABELS_PT).map(([key, label]) => [label.toLowerCase().trim(), key])
)

export function getFactLabel(key) {
  return FACT_LABELS_PT[key] ?? key
}

/** Replace known English fact keys (and "Rule N") in a string with Portuguese */
export function translateFactString(str) {
  if (!str || typeof str !== 'string') return str
  let out = str
  for (const [key, label] of Object.entries(FACT_LABELS_PT)) {
    out = out.split(key).join(label)
  }
  for (let i = 1; i <= 10; i++) {
    out = out.split(`Rule ${i}`).join(`Regra ${i}`)
  }
  out = out.split('If ').join('Se ').split(' then ').join(' então ').split(' and ').join(' e ')
  return out
}
