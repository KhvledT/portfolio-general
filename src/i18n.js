import i18n from 'i18next'
import { initReactI18next } from 'react-i18next'

const resources = {
  en: {
    translation: {
      nav: {
        home: 'Home',
        about: 'About',
        services: 'Services',
        projects: 'Projects',
        faq: 'FAQ',
        contact: 'Contact',
        theme: 'Theme',
        language: 'Language',
        light: 'Light',
        dark: 'Dark',
      },
      reviews: {
        show: 'Show Reviews',
        hide: 'Hide Reviews',
        view: 'View Reviews',
      },
      hero: {
        title: 'Build a simple, professional portfolio',
        subtitle: 'Clean and modern design that works for anyone',
        cta: 'Get Started',
      },
      reviews: {
        show: 'عرض الآراء',
        hide: 'إخفاء الآراء',
        view: 'عرض الآراء',
      },
      about: {
        title: 'About Me',
        body: 'I am a multidisciplinary professional creating clean, modern experiences. This template is designed to be simple, reusable, and easy to adapt to any profile.',
      },
      services: {
        title: 'Services',
        list: [
          { title: 'Design', desc: 'Clean UI/UX grounded in accessibility and clarity.' },
          { title: 'Development', desc: 'Fast, modern, and responsive frontends.' },
          { title: 'Branding', desc: 'Cohesive identity across touchpoints.' },
          { title: 'Consulting', desc: 'Practical guidance to launch and grow.' },
        ],
      },
      info: {
        title: 'What This Portfolio Is About',
        body: 'A single-page portfolio that is easy to use, fast to customize, and ready for both English and Arabic with dark mode built-in.',
      },
      projects: {
        title: 'Projects',
        items: [
          { title: 'Project One', tag: 'UI/UX', desc: 'Modern interface exploration.' },
          { title: 'Project Two', tag: 'Web App', desc: 'Fast and accessible SPA.' },
          { title: 'Project Three', tag: 'Brand', desc: 'Identity refresh and system.' },
          { title: 'Project Four', tag: 'Landing', desc: 'Conversion-focused design.' },
          { title: 'Project Five', tag: 'Dashboard', desc: 'Insightful data visuals.' },
          { title: 'Project Six', tag: 'Mobile', desc: 'Responsive-first patterns.' },
        ],
      },
      testimonials: {
        title: 'Testimonials',
        list: [
          { name: 'Alex', role: 'Founder', quote: 'A pleasure to work with — reliable and thoughtful.' },
          { name: 'Sam', role: 'PM', quote: 'Delivered on time with excellent communication.' },
          { name: 'Riley', role: 'Designer', quote: 'Clean and modern outcomes every time.' },
        ],
      },
      cta: {
        title: 'Ready to start your project?',
        button: 'Let’s Talk',
      },
      footer: {
        quickLinks: 'Quick Links',
        home: 'Home',
        contact: 'Contact',
        socials: 'Follow',
        copyright: 'All rights reserved.',
      },
      contact: {
        title: 'Contact',
        name: 'Name',
        email: 'Email',
        message: 'Message',
        send: 'Send Message',
        success: 'Message sent. Thank you!',
        errors: {
          name: 'Please enter your name',
          email: 'Please enter a valid email',
          message: 'Please enter a message',
        },
      },
    },
  },
  ar: {
    translation: {
      nav: {
        home: 'الرئيسية',
        about: 'نبذة',
        services: 'الخدمات',
        projects: 'الأعمال',
        faq: 'الأسئلة',
        contact: 'تواصل',
        theme: 'الوضع',
        language: 'اللغة',
        light: 'فاتح',
        dark: 'داكن',
      },
      hero: {
        title: 'أنشئ معرض أعمال بسيطًا واحترافيًا',
        subtitle: 'تصميم حديث ونظيف مناسب للجميع',
        cta: 'ابدأ الآن',
      },
      about: {
        title: 'نبذة عني',
        body: 'أنا محترف متعدد التخصصات أصنع تجارب نظيفة وحديثة. هذا القالب بسيط وقابل لإعادة الاستخدام وسهل التكيّف مع أي ملف شخصي.',
      },
      services: {
        title: 'الخدمات',
        list: [
          { title: 'التصميم', desc: 'واجهات واضحة وسهلة الوصول.' },
          { title: 'التطوير', desc: 'واجهات سريعة وحديثة ومتجاوبة.' },
          { title: 'الهوية البصرية', desc: 'هوية متناسقة عبر القنوات.' },
          { title: 'الاستشارة', desc: 'إرشاد عملي للإطلاق والنمو.' },
        ],
      },
      info: {
        title: 'هدف هذا المعرض',
        body: 'صفحة واحدة سهلة الاستخدام، سريعة التخصيص، وجاهزة باللغتين العربية والإنجليزية مع الوضع الداكن.',
      },
      projects: {
        title: 'المشاريع',
        items: [
          { title: 'المشروع الأول', tag: 'تصميم واجهات', desc: 'استكشاف واجهات حديثة.' },
          { title: 'المشروع الثاني', tag: 'تطبيق ويب', desc: 'تجربة سريعة وسهلة الوصول.' },
          { title: 'المشروع الثالث', tag: 'هوية', desc: 'تحديث هوية ونظام بصري.' },
          { title: 'المشروع الرابع', tag: 'صفحة هبوط', desc: 'تصميم يركز على التحويل.' },
          { title: 'المشروع الخامس', tag: 'لوحة تحكم', desc: 'تصورات بيانات مفيدة.' },
          { title: 'المشروع السادس', tag: 'موبايل', desc: 'أنماط تستجيب أولاً.' },
        ],
      },
      testimonials: {
        title: 'آراء العملاء',
        list: [
          { name: 'أحمد', role: 'مؤسس', quote: 'تعاون ممتع — موثوق وذو تفكير عميق.' },
          { name: 'سارة', role: 'مديرة مشروع', quote: 'تسليم في الوقت مع تواصل ممتاز.' },
          { name: 'خالد', role: 'مصمم', quote: 'نتائج نظيفة وحديثة في كل مرة.' },
        ],
      },
      cta: {
        title: 'جاهز للبدء؟',
        button: 'تواصل معي',
      },
      footer: {
        quickLinks: 'روابط سريعة',
        home: 'الرئيسية',
        contact: 'تواصل',
        socials: 'تابع',
        copyright: 'جميع الحقوق محفوظة.',
      },
      contact: {
        title: 'تواصل',
        name: 'الاسم',
        email: 'البريد الإلكتروني',
        message: 'الرسالة',
        send: 'إرسال',
        success: 'تم الإرسال. شكرًا لك!',
        errors: {
          name: 'يرجى إدخال الاسم',
          email: 'يرجى إدخال بريد إلكتروني صحيح',
          message: 'يرجى إدخال الرسالة',
        },
      },
    },
  },
}

const getSavedLanguage = () => {
  const saved = localStorage.getItem('lang')
  if (saved === 'ar' || saved === 'en') return saved
  // Default: try browser language
  const browser = navigator.language?.toLowerCase().startsWith('ar') ? 'ar' : 'en'
  return browser
}

const applyDirAttributes = (lng) => {
  const dir = lng === 'ar' ? 'rtl' : 'ltr'
  const lang = lng
  const root = document.documentElement
  root.setAttribute('dir', dir)
  root.setAttribute('lang', lang)
}

i18n
  .use(initReactI18next)
  .init({
    resources,
    lng: getSavedLanguage(),
    fallbackLng: 'en',
    interpolation: { escapeValue: false },
  })

i18n.on('languageChanged', (lng) => {
  localStorage.setItem('lang', lng)
  applyDirAttributes(lng)
})

// Apply for initial load
applyDirAttributes(i18n.language)

export default i18n


