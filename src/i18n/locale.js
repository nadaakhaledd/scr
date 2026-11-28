import { createContext, createElement, useContext, useEffect, useMemo, useState } from 'react'
import { ar } from './ar'
import { en } from './en'

const DICTIONARIES = { en, ar }
const STORAGE_KEY = 'scr-locale'

const LanguageContext = createContext(null)

function readLocale() {
  if (document.documentElement.lang === 'ar') return 'ar'
  const saved = localStorage.getItem(STORAGE_KEY)
  return saved === 'ar' ? 'ar' : 'en'
}

function lookup(dictionary, key) {
  return key.split('.').reduce((value, part) => value?.[part], dictionary)
}

function read(locale, key) {
  const dictionary = DICTIONARIES[locale] || en
  const value = lookup(dictionary, key)
  return value === undefined ? lookup(en, key) : value
}

export function translate(locale, key, vars) {
  const value = read(locale, key)
  if (typeof value !== 'string') return key
  if (!vars) return value
  return value.replace(/\{(\w+)\}/g, (_, name) => (vars[name] == null ? '' : String(vars[name])))
}

export function LanguageProvider({ children }) {
  const [locale, setLocale] = useState(readLocale)

  useEffect(() => {
    document.documentElement.lang = locale
    document.documentElement.dir = locale === 'ar' ? 'rtl' : 'ltr'
    localStorage.setItem(STORAGE_KEY, locale)
  }, [locale])

  const value = useMemo(
    () => ({
      locale,
      setLocale,
      t: (key, vars) => translate(locale, key, vars),
      raw: (key) => read(locale, key),
    }),
    [locale],
  )

  return createElement(LanguageContext.Provider, { value }, children)
}

export function useLocale() {
  const value = useContext(LanguageContext)
  if (!value) throw new Error('useLocale must be used within LanguageProvider')
  return value
}
