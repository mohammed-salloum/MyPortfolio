# Mohammed Salloum | Frontend Developer Portfolio

💼 **Personal Project | December 2026**

A modern, multilingual, and accessible personal portfolio built with **React 19**, **TypeScript**, **Vite 8**, and **React Router 7**.

The portfolio showcases my professional background, technical skills, services, and selected projects through a responsive interface with customizable appearance, multilingual navigation, accessibility features, and a fully functional contact form.

Designed with a focus on performance, usability, maintainability, and a consistent user experience across desktop, tablet, and mobile devices.

## 🚀 Live Portfolio

🌐 [**View My Portfolio**](https://mohammedsalloum.web.app/)

Available in:

- English
- العربية
- Deutsch

## ✨ Features

### 🌍 Internationalization & Routing

- **Multilingual Support:** English, Arabic, and German powered by i18next and react-i18next.
- **Localized Routing:** Dedicated language routes with automatic locale detection and navigation.
- **RTL/LTR Support:** Automatic layout direction based on the active language.
- **Localized Content:** Translated page content, navigation, interface labels, and metadata.
- **Language-Aware Typography:** Automatic font selection based on the active language.

### 🎨 Appearance & Personalization

- **Theme Modes:** Dark, light, and system themes with operating system preference detection.
- **Accent Color Customization:** Personalized interface accent colors.
- **Font Customization:** Selectable font families.
- **Font Size Controls:** Adjustable interface typography.
- **Persistent Preferences:** Appearance and accessibility settings saved in localStorage.
- **Early Preference Initialization:** Applies saved preferences before the application renders to minimize visual flashing during page load.

### ♿ Accessibility

- **Reduced Motion:** Option to minimize animations and motion effects.
- **High Contrast:** Enhanced contrast mode for improved readability.
- **Keyboard Navigation:** Keyboard-accessible navigation and interactive controls.
- **Accessible Dialogs:** Improved dialog interaction and focus management.
- **Responsive Typography:** Readable layouts across different screen sizes.

### 🌐 Offline Support & Connectivity

- **Offline Fallback Page:** Dedicated page displayed when the visitor is offline.
- **Multilingual Offline Experience:** English, Arabic, and German support.
- **Preference-Aware Offline Page:** Respects saved theme, accent color, font family, font size, and accessibility preferences.
- **Local Font Caching:** Uses locally cached Inter and Cairo fonts for offline rendering.
- **Service Worker:** Handles offline navigation fallback and essential asset caching.
- **Cache Versioning:** Updates cached resources and removes outdated application caches.
- **Connectivity Detection:** Monitors website availability and responds to connectivity changes.
- **Dynamic Favicon:** Automatically switches between online and offline favicon variants.
- **Offline Reload:** Allows visitors to retry loading the website when connectivity is restored.

### 🔎 Search & Navigation

- **Smart Search:** Multilingual fuzzy search powered by Fuse.js.
- **Keyboard Shortcuts:** Open search using `Ctrl + K` or `⌘ + K`.
- **Interactive Navigation:** Active-section tracking and smooth section navigation.
- **Scroll Management:** Handles navigation, hash links, and scroll restoration.
- **Localized Navigation:** Preserves the active language across internal routes.

### 📬 Contact Form

- **Contact Fields:** Name, email, subject, and message.
- **Client-Side Validation:** Required field checks, email format validation, and field-specific character limits.
- **Input Sanitization:** Trims unnecessary whitespace before submission.
- **Localized Error Feedback:** Field-specific validation messages in supported languages.
- **EmailJS Integration:** Sends contact form submissions using EmailJS.
- **Google reCAPTCHA v2:** Checkbox-based human verification to help prevent automated submissions.
- **Honeypot Protection:** Hidden field used to detect and reject automated form submissions.
- **Submission States:** Clear idle, sending, success, and error feedback.
- **Duplicate Submission Prevention:** Prevents repeated submissions while a request is being processed.
- **Form Accessibility:** Automatic focus on the first invalid field and clear validation feedback.
- **Form Reset:** Resets form fields and CAPTCHA after submission.

### 🔍 SEO & Metadata

- **Localized SEO Metadata:** Language-specific page titles and descriptions.
- **Canonical URLs:** Canonical metadata for localized pages.
- **Hreflang Alternatives:** Language alternatives for English, Arabic, and German.
- **Open Graph:** Social-sharing metadata and preview image.
- **Twitter Cards:** Metadata for link previews on supported platforms.
- **Structured Data:** Schema.org Person markup.
- **Dynamic Page Titles:** Updates page titles during internal navigation.
- **Early Metadata Initialization:** Initializes localized metadata before the application renders.

### 📱 Responsive Design

- Mobile-first responsive layouts.
- Optimized navigation and interactive elements for smaller screens.
- Consistent visual experience across desktop, tablet, and mobile devices.

## 📸 Screenshots

### Desktop

| Section | Preview |
|:--|:--:|
| Home — Dark | ![Home — Dark](screenshots/desktop/01-home-dark.png) |
| About — Dark | ![About — Dark](screenshots/desktop/02-about-dark.png) |
| Development Process — Dark | ![Development Process — Dark](screenshots/desktop/03-development-process-dark.png) |
| Skills — Dark | ![Skills — Dark](screenshots/desktop/04-skills-dark.png) |
| Services — Dark | ![Services — Dark](screenshots/desktop/05-services-dark.png) |
| Projects — Dark | ![Projects — Dark](screenshots/desktop/06-projects-dark.png) |
| Contact — Dark | ![Contact — Dark](screenshots/desktop/07-contact-dark.png) |
| Footer — Dark | ![Footer — Dark](screenshots/desktop/08-footer-dark.png) |

### Mobile

| Section | Preview |
|:--|:--:|
| Home — Dark | ![Home — Dark](screenshots/mobile/01-home-dark.png) |
| Navigation — Dark | ![Navigation — Dark](screenshots/mobile/02-navigation-dark.png) |
| Search — Dark | ![Search — Dark](screenshots/mobile/03-search-dark.png) |
| Settings — Dark | ![Settings — Dark](screenshots/mobile/04-settings-dark.png) |

## 🚀 Featured Projects

### DentFlow

A dental clinic management system designed to simulate practical clinic workflows and streamline patient management.

- **Live Demo:** [DentFlow](https://dent-flow-ae.web.app/)
- **Repository:** [GitHub](https://github.com/mohammed-salloum/DentFlow)
- **Technologies:** React, TypeScript, React Router, React Hook Form, Yup, i18next, Bootstrap 5, Context API, and Firebase Hosting.
- **Features:** Patient management, workflow tracking, form validation, multilingual support, and responsive RTL/LTR layouts.
- **CI/CD:** Automated Firebase deployment using GitHub Actions.

### TheFund

A bilingual financial web platform featuring a responsive interface and customizable appearance settings.

- **Live Demo:** [TheFund](https://the-fund-ae.web.app/)
- **Repository:** [GitHub](https://github.com/mohammed-salloum/TheFund)
- **Technologies:** React, TypeScript, React Router, React Context API, i18next, Bootstrap 5, CSS Variables, and localStorage.
- **Features:** Arabic and English support, RTL/LTR layouts, dark and light themes, and persistent user preferences.

### MobiPlayStore

An e-commerce application offering a modern shopping experience with product discovery and user-oriented features.

- **Live Demo:** [MobiPlayStore](https://mobiplaystore-syr.web.app/)
- **Repository:** [GitHub](https://github.com/mohammed-salloum/MobiPlayStore)
- **Technologies:** React, Redux Toolkit, React Router, Context API, React Select, i18next, Bootstrap 5, Node.js, Express.js, and Google Maps API.

## 🛠️ Tech Stack

### Core

- React 19
- TypeScript
- Vite 8
- React Router 7

### UI & Styling

- Bootstrap 5
- CSS3
- CSS Variables and Design Tokens
- Bootstrap Icons
- React Icons
- Inter and Cairo fonts

### State Management & Internationalization

- React Context API
- i18next
- react-i18next
- localStorage

### Search & User Interaction

- Fuse.js
- cmdk
- React Hooks

### Forms & Security

- EmailJS
- React Google reCAPTCHA
- Client-side form validation
- Honeypot spam protection

### Offline & Connectivity

- Service Workers
- Cache Storage API
- Connectivity Detection
- Offline Fallback
- Dynamic Favicon

### Hosting & Deployment

- Firebase Hosting
- Firebase CLI

## 🏗️ Application Architecture

The application uses **React Router Framework Mode** with client-side rendering and prerendering.

- **Client-Side Rendering:** Application rendering is handled on the client.
- **Prerendering:** Configured routes are generated during the production build.
- **Localized Route Structure:** Language-specific layouts and pages.
- **Reusable Components:** Shared UI components and modular page sections.
- **Custom Hooks:** Encapsulated logic for navigation, preferences, and interaction behavior.
- **Context-Based State:** Shared application preferences and state management.
- **Separation of Concerns:** Organized components, hooks, contexts, data, and styles.
- **Offline Architecture:** Service Worker-based caching and offline navigation fallback.
- **Connectivity Awareness:** Separate online and offline favicon assets reflect the website's connectivity status.

## 📁 Project Structure

```text
MyPortfolio/
├── public/
│   ├── documents/
│   ├── fonts/
│   │   ├── cairo/
│   │   └── inter/
│   ├── icons/
│   │   ├── offline/
│   │   └── online/
│   ├── images/
│   ├── projects/
│   ├── connectivity.txt
│   ├── offline.html
│   └── service-worker.js
│
├── screenshots/
│   ├── desktop/
│   └── mobile/
│
├── src/
│   ├── components/
│   ├── context/
│   ├── data/
│   ├── hooks/
│   ├── i18n/
│   ├── pages/
│   ├── routes/
│   ├── styles/
│   ├── utils/
│   ├── entry.client.tsx
│   ├── root.tsx
│   └── routes.ts
│
├── .env.example
├── .gitignore
├── .firebaserc
├── firebase.json
├── package.json
├── package-lock.json
├── react-router.config.ts
├── vite.config.ts
└── README.md
```

## ⚙️ Getting Started

### Prerequisites

- Node.js (LTS recommended)
- npm
- Git

### Installation

Clone the repository and install dependencies:

```bash
git clone https://github.com/mohammed-salloum/MyPortfolio.git

cd MyPortfolio

npm install
```

### Environment Variables

The contact form and Google reCAPTCHA require the following environment variables.

The repository includes a `.env.example` file containing the required variable names and placeholder values:

```env
VITE_EMAILJS_SERVICE_ID=your_emailjs_service_id
VITE_EMAILJS_TEMPLATE_ID=your_emailjs_template_id
VITE_EMAILJS_PUBLIC_KEY=your_emailjs_public_key
VITE_RECAPTCHA_SITE_KEY=your_recaptcha_site_key
```

Create your local `.env` file by copying `.env.example`.

**Windows PowerShell:**

```powershell
Copy-Item .env.example .env
```

**macOS / Linux:**

```bash
cp .env.example .env
```

Replace the placeholder values in `.env` with your actual EmailJS and Google reCAPTCHA configuration values.

Make sure the required environment variables are configured before running the production build.

**Note:** The `.env` file contains local configuration and must not be committed to the repository. The `.env.example` file should be committed so other developers can identify the required environment variables.

Vite environment variables prefixed with `VITE_` are exposed to the client-side application. Do not store private credentials or server-side secrets in them.

### Development

```bash
npm run dev
```

Open the local URL displayed in your terminal.

### Type Checking

```bash
npm run typecheck
```

### Production Build

```bash
npm run build
```

The production build is generated in:

```text
build/client
```

### Preview Production Build

```bash
npm run preview
```

## 🚀 Deployment

The portfolio is deployed using **Firebase Hosting**.

The Firebase Hosting configuration uses `build/client` as its public directory and includes a fallback rewrite for client-side routing.

Before deploying, make sure the required environment variables are available in the build environment.

To deploy the portfolio:

```bash
npm run build

firebase deploy --only hosting:portfolio
```

Make sure the Firebase CLI is installed and authenticated, and that the `portfolio` hosting target is configured.

**Live Website:** [mohammedsalloum.web.app](https://mohammedsalloum.web.app/)

## 👨‍💻 About Me

I'm **Mohammed Salloum**, a Frontend Developer interested in building modern, responsive, and accessible web applications.

My primary technologies include React, TypeScript, and JavaScript. I enjoy developing interactive user interfaces, implementing multilingual experiences, integrating APIs, and improving application usability.

I'm continuously developing my technical skills and looking forward to contributing to a professional development team.

## 📬 Contact

- **Portfolio:** [mohammedsalloum.web.app](https://mohammedsalloum.web.app/)
- **GitHub:** [mohammed-salloum](https://github.com/mohammed-salloum)
- **LinkedIn:** [mohammed-salloum-dev](https://www.linkedin.com/in/mohammed-salloum-dev/)
- **Email:** [mohammed.e.salloum@gmail.com](mailto:mohammed.e.salloum@gmail.com)

## 📄 License

This is a personal portfolio project. All rights reserved.