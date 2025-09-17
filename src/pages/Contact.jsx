import { useTranslation } from 'react-i18next'
import ContactSection from '../components/sections/ContactSection'

function Contact() {
  const { t } = useTranslation()
  return (
    <ContactSection />
  )
}

export default Contact


