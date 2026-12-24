import { createContext, useContext } from 'react'

export const LanguageContext = createContext(null)
export const useLanguage = () => useContext(LanguageContext)

// Fills {placeholders}: fill('Hi {name}', { name: 'Ali' })
export const fill = (text, values) => text.replace(/\{(\w+)\}/g, (_, key) => values[key])
