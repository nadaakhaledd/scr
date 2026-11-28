import {
  Atom,
  Beaker,
  CloudRain,
  Droplets,
  FlaskConical,
  Hexagon,
  Thermometer,
} from 'lucide-react'

export const FEATURES = [
  {
    key: 'N',
    apiKey: 'N',
    label: 'Nitrogen',
    symbol: 'N',
    unit: 'kg/ha',
    placeholder: 'e.g. 90',
    min: 0,
    max: 200,
    hint: 'Available nitrogen from the soil test, between 0 and 200 kg/ha.',
    about:
      'Nitrogen drives leaf growth. Enter the soil-test value in kilograms per hectare.',
    icon: Atom,
    group: 'soil',
  },
  {
    key: 'P',
    apiKey: 'P',
    label: 'Phosphorus',
    symbol: 'P',
    unit: 'kg/ha',
    placeholder: 'e.g. 42',
    min: 0,
    max: 200,
    hint: 'Available phosphorus from the soil test, between 0 and 200 kg/ha.',
    about:
      'Phosphorus supports roots and early growth. Use the same soil-test unit as nitrogen.',
    icon: FlaskConical,
    group: 'soil',
  },
  {
    key: 'K',
    apiKey: 'K',
    label: 'Potassium',
    symbol: 'K',
    unit: 'kg/ha',
    placeholder: 'e.g. 43',
    min: 0,
    max: 250,
    hint: 'Available potassium from the soil test, between 0 and 250 kg/ha.',
    about:
      'Potassium helps water balance and crop quality. Enter it in kilograms per hectare.',
    icon: Hexagon,
    group: 'soil',
  },
  {
    key: 'ph',
    apiKey: 'ph',
    label: 'pH Value',
    symbol: 'pH',
    unit: '',
    suffix: 'pH',
    placeholder: 'e.g. 6.5',
    min: 0,
    max: 14,
    hint: 'Soil pH on the 0 to 14 scale. 7 is neutral.',
    about:
      'Soil pH changes how much of each nutrient a crop can take up. Most cropped soils sit between 4 and 9.',
    icon: Beaker,
    group: 'soil',
  },
  {
    key: 'temperature',
    apiKey: 'temperature',
    label: 'Temperature',
    symbol: '°C',
    unit: '°C',
    placeholder: 'e.g. 26.5',
    min: 0,
    max: 55,
    hint: 'Average air temperature for the season, between 0 and 55 °C.',
    about: 'Use the air temperature the crop would live with, in degrees Celsius.',
    icon: Thermometer,
    group: 'weather',
  },
  {
    key: 'humidity',
    apiKey: 'humidity',
    label: 'Humidity',
    symbol: '%',
    unit: '%',
    placeholder: 'e.g. 80',
    min: 0,
    max: 100,
    hint: 'Relative humidity from 0% to 100%.',
    about: 'Relative humidity of the air, from dry at 0% to saturated at 100%.',
    icon: Droplets,
    group: 'weather',
  },
  {
    key: 'rainfall',
    apiKey: 'rainfall',
    label: 'Rainfall',
    symbol: 'mm',
    unit: 'mm',
    placeholder: 'e.g. 110',
    min: 0,
    max: 400,
    hint: 'Rainfall for the period the model should consider, between 0 and 400 mm.',
    about:
      'Rainfall in millimetres for the season or window your trained model expects.',
    icon: CloudRain,
    group: 'weather',
  },
]

export const FEATURE_GROUPS = [
  {
    id: 'soil',
    title: 'Soil report',
    description: 'Macronutrients and pH from a soil test.',
    keys: ['N', 'P', 'K', 'ph'],
  },
  {
    id: 'weather',
    title: 'Weather',
    description: 'Temperature, humidity, and rainfall for the season.',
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
  if (!value) {
    return `${feature.label} is required.`
  }
  if (value.length > 10 || !NUMBER_PATTERN.test(value)) {
    return `${feature.label} must be a number${feature.unit ? ` in ${feature.unit}` : ''}.`
  }
  const number = Number(value)
  if (!Number.isFinite(number)) {
    return `${feature.label} must be a number${feature.unit ? ` in ${feature.unit}` : ''}.`
  }
  if (number < feature.min || number > feature.max) {
    const unit = feature.unit ? ` ${feature.unit}` : ''
    return `${feature.label} must be between ${feature.min} and ${feature.max}${unit}.`
  }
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
