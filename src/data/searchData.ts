
import type { TFunction } from 'i18next'

import { projects } from './projectData'
import { contactEmail, contactMethods } from './contactData'

import type { SearchItem } from '../utils/searchConfig'

/* =========================
   Types
========================= */

interface SearchDataOptions {
  t: TFunction
}

/* =========================
   Skills
========================= */

const skills = [
  { name: 'HTML5', keywords: ['HTML', 'markup', 'web markup', 'لغة ترميز'] },
  { name: 'CSS3', keywords: ['CSS', 'styling', 'stylesheets', 'تنسيق الأنماط'] },
  { name: 'JavaScript', keywords: ['JS', 'ECMAScript', 'ES6', 'جافاسكريبت'] },
  { name: 'TypeScript', keywords: ['TS', 'typed JavaScript', 'تايب سكريبت'] },
  { name: 'React', keywords: ['React.js', 'ReactJS', 'frontend library', 'components', 'رياكت'] },
  { name: 'Redux Toolkit', keywords: ['Redux', 'RTK', 'state management', 'إدارة الحالة'] },
  { name: 'React Router', keywords: ['routing', 'route management', 'navigation', 'التوجيه', 'التنقل بين الصفحات'] },
  { name: 'Bootstrap 5', keywords: ['Bootstrap', 'CSS framework', 'responsive framework', 'إطار عمل CSS'] },
  { name: 'i18next', keywords: ['i18n', 'internationalization', 'localization', 'multilingual', 'تعدد اللغات', 'التدويل'] },
  { name: 'Python', keywords: ['Python language', 'بايثون'] },
  { name: 'C++', keywords: ['cpp', 'cplusplus', 'C plus plus'] },
  { name: 'MySQL', keywords: ['SQL', 'relational database', 'database management', 'قواعد بيانات'] },
  { name: 'SQLite', keywords: ['SQL database', 'relational database', 'lightweight database', 'قواعد بيانات'] },
  { name: 'Node.js', keywords: ['Node', 'JavaScript runtime', 'server-side JavaScript', 'باك إند', 'الخلفية'] },
  { name: 'Express.js', keywords: ['Express', 'ExpressJS', 'Node.js framework', 'backend framework', 'باك إند'] },
  { name: 'Django', keywords: ['Python framework', 'Django framework', 'جانغو'] },
  { name: 'RESTful APIs', keywords: ['REST API', 'REST APIs', 'API integration', 'API communication', 'واجهات برمجية', 'ربط APIs'] },
  { name: 'Git', keywords: ['version control', 'source control', 'إدارة الإصدارات'] },
  { name: 'GitHub', keywords: ['repositories', 'repos', 'code hosting', 'مستودعات الأكواد'] },
  { name: 'npm', keywords: ['Node package manager', 'package manager', 'dependency management', 'إدارة الحزم'] },
  { name: 'Vite', keywords: ['build tool', 'development server', 'frontend tooling', 'أداة بناء'] },
  { name: 'Visual Studio Code', keywords: ['VS Code', 'VSC', 'code editor', 'محرر أكواد'] },
  { name: 'Firebase Hosting', keywords: ['Firebase', 'web hosting', 'deployment', 'استضافة المواقع', 'نشر المواقع'] },
  { name: 'GitHub Actions', keywords: ['CI', 'CD', 'CI/CD', 'continuous integration', 'continuous deployment', 'automation', 'أتمتة'] },
  { name: 'Figma', keywords: ['prototyping', 'UI design', 'interface design', 'تصميم الواجهات', 'نماذج أولية'] },
  { name: 'OOP', keywords: ['object oriented programming', 'object-oriented', 'البرمجة كائنية التوجه'] },
  { name: 'Data Structures', keywords: ['algorithms', 'computer science', 'هياكل البيانات', 'الخوارزميات'] },
  { name: 'Responsive Design', keywords: ['responsive', 'mobile friendly', 'mobile-first', 'تصميم متجاوب', 'تصميم للموبايل'] },
  { name: 'Basic UI/UX Principles', keywords: ['UI', 'UX', 'user interface', 'user experience', 'usability', 'تجربة المستخدم', 'واجهة المستخدم'] },
  { name: 'MVC', keywords: ['model view controller', 'software architecture', 'معمارية MVC'] },
  { name: 'Component-Based Architecture', keywords: ['component architecture', 'reusable components', 'بنية المكونات', 'المكونات القابلة لإعادة الاستخدام'] },
  { name: 'State Management', keywords: ['application state', 'Redux', 'state handling', 'إدارة حالة التطبيق'] },
] as const

/* =========================
   Services
========================= */

const services = [
  'webDevelopment',
  'responsiveDesign',
  'interactiveInterfaces',
  'websiteDeployment',
  'portfolioDevelopment',
  'atsCv',
] as const

/* =========================
   Professional Experience
========================= */

const experiences = [
  'freelance',
  'solar',
  'itSupport',
  'accountant',
  'service',
] as const

/* =========================
   Languages
========================= */

const languages = [
  'arabic',
  'english',
  'german',
] as const

/* =========================
   Soft Skills
========================= */

const softSkills = [
  'problemSolving',
  'teamwork',
  'timeManagement',
  'adaptability',
  'attentionToDetail',
  'initiative',
] as const

/* =========================
   Search Data
========================= */

export function createSearchData({
  t,
}: SearchDataOptions): SearchItem[] {
  const items: SearchItem[] = []

  /* =========================
     Pages
  ========================= */

  items.push(
    {
      id: 'home-page',
      title: t('navigation.home'),
      description: t('home.hero.description'),
      category: 'page',
      keywords: [
        'home',
        'homepage',
        'main page',
        'landing page',
        'الرئيسية',
        'الصفحة الرئيسية',
        'الصفحة الأولى',
        'Startseite',
        'Start',
      ],
      destination: {
        type: 'page',
        path: '/',
      },
    },
    {
      id: 'about-page',
      title: t('navigation.about'),
      description: t('about.summary'),
      category: 'page',
      keywords: [
        'about',
        'profile',
        'biography',
        'personal information',
        'من أنا',
        'نبذة عني',
        'الملف الشخصي',
        'معلومات شخصية',
        'Über mich',
        'Profil',
        'Biografie',
      ],
      destination: {
        type: 'page',
        path: '/about',
      },
    },
    {
      id: 'contact-page',
      title: t('navigation.contact'),
      description: t('contact.description'),
      category: 'page',
      keywords: [
        'contact',
        'get in touch',
        'email',
        'social media',
        'تواصل',
        'اتصال',
        'معلومات التواصل',
        'طرق التواصل',
        'Kontakt',
        'Kontaktinformationen',
        'E-Mail',
      ],
      destination: {
        type: 'page',
        path: '/contact',
      },
    },
  )

  /* =========================
     Home Sections
  ========================= */

  const sections = [
    {
      id: 'hero',
      title: t('home.hero.subtitle'),
      description: t('home.hero.description'),
      keywords: [
        'hero',
        'introduction',
        'intro',
        'welcome',
        'مقدمة',
        'التعريف',
        'نبذة',
        'Einleitung',
        'Vorstellung',
      ],
    },
    {
      id: 'about',
      title: t('home.aboutPreview.title'),
      description: t('home.aboutPreview.description'),
      keywords: [
        'about section',
        'overview',
        'personal overview',
        'نبذة',
        'من أنا',
        'معلومات عني',
        'Über mich',
        'Überblick',
      ],
    },
    {
      id: 'skills',
      title: t('home.skills.title'),
      description: '',
      keywords: [
        'skills',
        'technical skills',
        'technologies',
        'tech stack',
        'مهارات',
        'المهارات التقنية',
        'تقنيات',
        'التقنيات المستخدمة',
        'Fähigkeiten',
        'Technologien',
        'Technischer Stack',
      ],
    },
    {
      id: 'services',
      title: t('home.services.title'),
      description: '',
      keywords: [
        'services',
        'what I offer',
        'solutions',
        'خدمات',
        'ماذا أقدم',
        'الحلول',
        'Dienstleistungen',
        'Angebot',
      ],
    },
    {
      id: 'projects',
      title: t('home.projects.title'),
      description: '',
      keywords: [
        'projects',
        'portfolio projects',
        'my work',
        'applications',
        'مشاريع',
        'أعمالي',
        'تطبيقات',
        'Projekte',
        'Arbeiten',
        'Anwendungen',
      ],
    },
  ] as const

  sections.forEach((section) => {
    items.push({
      id: `section-${section.id}`,
      title: section.title,
      description: section.description,
      category: 'section',
      keywords: [...section.keywords],
      destination: {
        type: 'section',
        hash: section.id,
      },
    })
  })

  /* =========================
     Skills
  ========================= */

  skills.forEach((skill) => {
    const skillId = skill.name
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-|-$/g, '')

    items.push({
      id: `skill-${skillId}`,
      title: skill.name,
      description: '',
      category: 'skill',
      keywords: [...skill.keywords],
      destination: {
        type: 'section',
        hash: 'skills',
      },
    })
  })

  /* =========================
     Services
  ========================= */

  services.forEach((service) => {
    const serviceName = service
      .replace(/([A-Z])/g, ' $1')
      .toLowerCase()

    items.push({
      id: `service-${service}`,
      title: t(`home.services.items.${service}.title`),
      description: t(`home.services.items.${service}.description`),
      category: 'service',
      keywords: [
        service,
        serviceName,
        'service',
        'professional service',
        'خدمة',
        'خدمات',
        'خدمات احترافية',
        'Dienstleistung',
        'Service',
      ],
      destination: {
        type: 'section',
        hash: 'services',
      },
    })
  })

  /* =========================
     Projects
  ========================= */

  projects.forEach((project) => {
    const title = t(`home.projects.items.${project.id}.title`)
    const description = t(`home.projects.items.${project.id}.description`)

    items.push({
      id: `project-${project.id}`,
      title,
      description,
      category: 'project',
      keywords: [
        project.id,
        project.category,
        'project',
        'web application',
        'website',
        'مشروع',
        'مشاريع',
        'تطبيق ويب',
        'موقع إلكتروني',
        'Projekt',
        'Webanwendung',
        'Webseite',
        ...project.technologies,
      ],
      destination: {
        type: 'section',
        hash: 'projects',
      },
    })
  })

  /* =========================
     Education
  ========================= */

  items.push({
    id: 'education',
    title: t('about.education.degree'),
    description: t('about.education.specialization'),
    category: 'education',
    keywords: [
      'education',
      'university',
      'degree',
      'academic background',
      'study',
      'تعليم',
      'دراسة',
      'جامعة',
      'شهادة',
      'المؤهل العلمي',
      'Ausbildung',
      'Studium',
      'Universität',
      'Abschluss',
    ],
    destination: {
      type: 'page',
      path: '/about',
    },
  })

  /* =========================
     Professional Experience
  ========================= */

  experiences.forEach((experience) => {
    const baseKey = `about.experience.items.${experience}`

    items.push({
      id: `experience-${experience}`,
      title: t(`${baseKey}.role`),
      description: t(`${baseKey}.description`),
      category: 'experience',
      keywords: [
        experience,
        t(`${baseKey}.company`),
        t(`${baseKey}.period`),
        'experience',
        'professional experience',
        'work history',
        'career',
        'خبرة',
        'خبرة مهنية',
        'خبرات العمل',
        'المسار المهني',
        'Berufserfahrung',
        'Beruflicher Werdegang',
        'Arbeitserfahrung',
      ],
      destination: {
        type: 'page',
        path: '/about',
      },
    })
  })

  /* =========================
     Languages
  ========================= */

  languages.forEach((language) => {
    const baseKey = `about.languages.items.${language}`

    items.push({
      id: `language-${language}`,
      title: t(`${baseKey}.name`),
      description: t(`${baseKey}.level`),
      category: 'language',
      keywords: [
        language,
        'language',
        'language proficiency',
        'language level',
        'لغات',
        'لغة',
        'مستوى اللغة',
        'مستوى الإتقان',
        'Sprache',
        'Sprachen',
        'Sprachniveau',
        'Sprachkenntnisse',
      ],
      destination: {
        type: 'page',
        path: '/about',
      },
    })
  })

  /* =========================
     Soft Skills
  ========================= */

  softSkills.forEach((skill) => {
    items.push({
      id: `soft-skill-${skill}`,
      title: t(`about.softSkills.items.${skill}`),
      description: '',
      category: 'softSkill',
      keywords: [
        skill,
        skill.replace(/([A-Z])/g, ' $1').toLowerCase(),
        'soft skills',
        'personal skills',
        'interpersonal skills',
        'مهارات شخصية',
        'مهارات ناعمة',
        'المهارات الفردية',
        'Soziale Kompetenzen',
        'Persönliche Fähigkeiten',
      ],
      destination: {
        type: 'page',
        path: '/about',
      },
    })
  })

  /* =========================
     Email
  ========================= */

  items.push({
    id: 'contact-email',
    title: t('contact.emailLabel'),
    description: contactEmail.address,
    category: 'contact',
    keywords: [
      'email',
      'e-mail',
      'mail',
      'gmail',
      'email address',
      contactEmail.address,
      'بريد إلكتروني',
      'عنوان البريد الإلكتروني',
      'إيميل',
      'E-Mail-Adresse',
      'Mailadresse',
    ],
    destination: {
      type: 'external',
      url: contactEmail.href,
    },
  })

  /* =========================
     Social Contact Methods
  ========================= */

  contactMethods
    .filter((method) =>
      method.key !== 'email' &&
      method.key !== 'facebook',
    )
    .forEach((method) => {
      const methodTitle = t(`footer.social.${method.key}`)

      items.push({
        id: `contact-${method.key}`,
        title: methodTitle,
        description: t('contact.description'),
        category: 'contact',
        keywords: [
          method.key,
          methodTitle,
          'social media',
          'social profile',
          'connect',
          'تواصل',
          'وسائل التواصل',
          'حسابات التواصل',
          'Soziale Medien',
          'Soziales Profil',
          'Kontakt',
        ],
        destination: {
          type: 'external',
          url: method.href,
        },
      })
    })

  /* =========================
     Localized Category Keywords
  ========================= */

  return items.map((item) => ({
    ...item,
    keywords: [
      ...new Set([
        ...item.keywords,
        item.category,
        t(`search.categories.${item.category}`),
      ]),
    ],
  }))
}
