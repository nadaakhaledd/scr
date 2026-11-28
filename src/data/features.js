export const FEATURES = [
  {
    key: 'N',
    apiKey: 'N',
    label: 'Nitrogen',
    unit: 'kg/ha',
    placeholder: 'Enter nitrogen value',
    min: 0,
    max: 200,
    hint: 'Available nitrogen from the soil test, between 0 and 200 kg/ha.',
  },
  {
    key: 'P',
    apiKey: 'P',
    label: 'Phosphorus',
    unit: 'kg/ha',
    placeholder: 'Enter phosphorus value',
    min: 0,
    max: 200,
    hint: 'Available phosphorus from the soil test, between 0 and 200 kg/ha.',
  },
  {
    key: 'K',
    apiKey: 'K',
    label: 'Potassium',
    unit: 'kg/ha',
    placeholder: 'Enter potassium value',
    min: 0,
    max: 250,
    hint: 'Available potassium from the soil test, between 0 and 250 kg/ha.',
  },
  {
    key: 'ph',
    apiKey: 'ph',
    label: 'pH Value',
    unit: '',
    placeholder: 'Enter pH value',
    min: 0,
    max: 14,
    hint: 'Soil pH on the 0 to 14 scale. 7 is neutral.',
  },
  {
    key: 'temperature',
    apiKey: 'temperature',
    label: 'Temperature',
    unit: '°C',
    placeholder: 'Enter temperature value',
    min: 0,
    max: 55,
    hint: 'Average air temperature for the season, between 0 and 55 °C.',
  },
  {
    key: 'humidity',
    apiKey: 'humidity',
    label: 'Humidity',
    unit: '%',
    placeholder: 'Enter humidity value',
    min: 0,
    max: 100,
    hint: 'Relative humidity from 0% to 100%.',
  },
  {
    key: 'rainfall',
    apiKey: 'rainfall',
    label: 'Rainfall',
    unit: 'mm',
    placeholder: 'Enter rainfall value',
    min: 0,
    max: 400,
    hint: 'Rainfall for the period the model should consider, between 0 and 400 mm.',
  },
]

export const FEATURE_GROUPS = [
  {
    id: 'soil',
    title: 'Soil report',
    keys: ['N', 'P', 'K', 'ph'],
  },
  {
    id: 'weather',
    title: 'Weather',
    keys: ['temperature', 'humidity', 'rainfall'],
  },
]

const FEATURE_MAP = Object.fromEntries(FEATURES.map((feature) => [feature.key, feature]))

export function getFeature(key) {
  return FEATURE_MAP[key]
}

const NUMBER_PATTERN = /^-?(?:\d+\.?\d*|\.\d+)$/

export function validateFeature(feature, raw) {
  const value = String(raw ?? '').trim()
  if (!value) return 'required'
  if (value.length > 10 || !NUMBER_PATTERN.test(value)) return 'invalid'
  const number = Number(value)
  if (!Number.isFinite(number)) return 'invalid'
  if (number < feature.min || number > feature.max) return 'range'
  return ''
}

export function validateAll(values) {
  const errors = {}
  for (const feature of FEATURES) {
    const message = validateFeature(feature, values[feature.key])
    if (message) errors[feature.key] = message
  }
  return errors
}

export function emptyValues() {
  return Object.fromEntries(FEATURES.map((feature) => [feature.key, '']))
}

export function toPredictionPayload(values) {
  return Object.fromEntries(
    FEATURES.map((feature) => [feature.apiKey, Number(String(values[feature.key]).trim())]),
  )
}
