import { createContext, useContext, useEffect, useState } from 'react'

const ConfigContext = createContext(null)
const REVIEWS_KEY = 'reviews_enabled'

export function ConfigProvider({ children }) {
  const [reviewsEnabled, setReviewsEnabled] = useState(() => {
    const saved = localStorage.getItem(REVIEWS_KEY)
    if (saved === 'true' || saved === 'false') return saved === 'true'
    return true
  })

  useEffect(() => {
    localStorage.setItem(REVIEWS_KEY, String(reviewsEnabled))
  }, [reviewsEnabled])

  const toggleReviews = () => setReviewsEnabled((v) => !v)

  return (
    <ConfigContext.Provider value={{ reviewsEnabled, setReviewsEnabled, toggleReviews }}>
      {children}
    </ConfigContext.Provider>
  )
}

export function useConfig() {
  const ctx = useContext(ConfigContext)
  if (!ctx) throw new Error('useConfig must be used within ConfigProvider')
  return ctx
}


