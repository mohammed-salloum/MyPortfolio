# Mohammed Salloum | Frontend Developer Portfolio

A modern, responsive, and multilingual personal portfolio built with **React 19**, **TypeScript**, and **Vite 8**.

Designed to showcase my professional background, technical skills, services, and selected projects through a clean, accessible, and customizable user interface.

## 🌐 Live Demo

**[View My Portfolio](https://mohammedsalloum.web.app)**

## ✨ Features

- **Multilingual Support:** English, Arabic, and German using i18next.
- **Localized Routing:** Dedicated routes for `/en`, `/ar`, and `/de`.
- **RTL / LTR Support:** Automatic layout direction based on the selected language.
- **Theme Customization:** Dark, light, and system themes.
- **Appearance Settings:** Customizable accent colors, fonts, and font sizes.
- **Persistent Preferences:** Settings saved using localStorage.
- **Accessibility:** Reduced motion, high contrast, and keyboard-friendly navigation.
- **Responsive Design:** Optimized for desktop, tablet, and mobile.
- **SEO:** Meta descriptions, Open Graph, and Twitter Card metadata.

## 📸 Screenshots

### Desktop

| Section | Preview |
|---|---|
| Home — Dark | ![Home — Dark](screenshots/desktop/01-home-dark.png) |
| About — Dark | ![About — Dark](screenshots/desktop/02-about-dark.png) |
| Projects — Dark | ![Projects — Dark](screenshots/desktop/03-projects-dark.png) |
| Skills — Light | ![Skills — Light](screenshots/desktop/04-skills-light.png) |
| Services — Light | ![Services — Light](screenshots/desktop/05-services-light.png) |
| Contact — Light | ![Contact — Light](screenshots/desktop/06-contact-light.png) |
| Footer — Dark | ![Footer — Dark](screenshots/desktop/07-footer-dark.png) |

### Mobile

| Section | Preview |
|---|---|
| Home — Dark | ![Home — Dark](screenshots/mobile/01-home-dark.png) |
| Navigation — Dark | ![Navigation — Dark](screenshots/mobile/02-navigation-dark.png) |
| Settings — Dark | ![Settings — Dark](screenshots/mobile/03-settings-dark.png) |

## 🚀 Featured Projects

### DentFlow

A dental clinic management application designed to streamline patient management, appointment booking, and daily clinic workflows.

- **Live Demo:** [DentFlow](https://dent-flow-ae.web.app)
- **Repository:** [GitHub](https://github.com/mohammed-salloum/DentFlow)
- **Technologies:** React, TypeScript, React Router, React Hook Form, Yup, i18next, Bootstrap 5, Context API, Google Fonts, React Datepicker, libphonenumber-js, and Firebase Hosting.
- **CI/CD:** Automated deployment to Firebase Hosting using GitHub Actions.

### TheFund

A bilingual web platform featuring a customizable multi-theme system and a responsive user interface.

- **Live Demo:** [TheFund](https://the-fund-ae.web.app)
- **Repository:** [GitHub](https://github.com/mohammed-salloum/TheFund)
- **Technologies:** React, TypeScript, i18next, React Router v6, Bootstrap 5, CSS Variables, React Context API, LocalStorage, and Firebase Hosting.

### MobiPlayStore

An e-commerce application offering a modern shopping experience with user accounts, product reviews, and integrated payment functionality.

- **Live Demo:** [MobiPlayStore](https://mobiplaystore-syr.web.app)
- **Repository:** [GitHub](https://github.com/mohammed-salloum/MobiPlayStore)
- **Technologies:** React, Redux Toolkit, React Router, Context API, React Select, i18next, Bootstrap 5, CSS3, Node.js, Express.js, Firebase Hosting, and Google Maps API.

## 🛠️ Tech Stack

**Frontend**
- React 19
- TypeScript
- Vite 8
- React Router
- Bootstrap 5
- React Bootstrap

**Styling & UI**
- CSS3
- CSS Variables and Design Tokens
- Bootstrap Icons
- React Icons
- React Simple Icons
- Google Fonts: Inter and Cairo

**Internationalization & State Management**
- i18next
- react-i18next
- React Context API
- localStorage

**Deployment**
- Firebase Hosting

## 📁 Project Structure

```text
my-portfolio/
├── public/
│   ├── documents/
│   ├── icons/
│   ├── images/
│   └── projects/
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
│   ├── pages/
│   ├── i18n/
│   ├── styles/
│   └── ...
│
├── firebase.json
├── .firebaserc
├── index.html
├── package.json
└── README.md
```

## ⚙️ Getting Started

### Prerequisites

- Node.js (LTS recommended)
- npm
- Git

### Installation

1. Clone the repository:

   ```bash
   git clone https://github.com/mohammed-salloum/MyPortfolio.git
   ```

2. Navigate to the project directory:

   ```bash
   cd MyPortfolio
   ```

3. Install dependencies:

   ```bash
   npm install
   ```

4. Start the development server:

   ```bash
   npm run dev
   ```

5. Open the local URL displayed in your terminal.

### Production Build

```bash
npm run build
```

### Preview Production Build

```bash
npm run preview
```

The production build is generated in the `dist` directory.

## 🚀 Deployment

This portfolio is deployed using Firebase Hosting.

To deploy, configure the Firebase CLI, authenticate with your account, and run:

```bash
firebase deploy --only hosting:portfolio
```

The Firebase Hosting target must be configured in your project.

## 👨‍💻 About Me

I'm **Mohammed Salloum**, a Junior Frontend Developer focused on building modern, responsive, and user-friendly web applications.

My main interests include React, TypeScript, JavaScript, responsive design, and creating accessible user experiences.

I'm continuously developing my skills and looking forward to contributing to a professional development team.

## 📬 Contact

- **Email:** [mohammed.e.salloum@gmail.com](mailto:mohammed.e.salloum@gmail.com)
- **GitHub:** [mohammed-salloum](https://github.com/mohammed-salloum)
- **LinkedIn:** [mohammed-salloum-dev](https://www.linkedin.com/in/mohammed-salloum-dev/)
- **Portfolio:** [mohammedsalloum.web.app](https://mohammedsalloum.web.app)

## 📄 License

This is a personal portfolio project. All rights reserved.