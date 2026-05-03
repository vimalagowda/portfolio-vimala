# Vimala K V - Portfolio Website

A modern, professional, and ATS-friendly personal portfolio website built with React, TypeScript, and Tailwind CSS.

## 🚀 Features
- **Modern UI**: Tech-focused design with glassmorphism and smooth animations.
- **Dark/Light Mode**: Full support for system and manual theme toggling.
- **Multi-language**: Support for English and German (DE/EN toggle).
- **Responsive**: Mobile-first design that looks great on all devices.
- **ATS Friendly**: Structured semantic HTML and clear typography.
- **Framer Motion**: Premium scroll-reveal and interaction animations.
- **Recruiter Focused**: Highlights academic achievements (VTU Gold Medalist), research, and industry experience.

## 🛠️ Tech Stack
- **Framework**: React 18
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Icons**: Lucide React
- **Animations**: Framer Motion
- **Build Tool**: Vite

## 📂 Folder Structure
```text
src/
├── components/     # Reusable UI components (Navbar, Footer)
├── context/        # Theme & Language state management
├── data/           # Content and translation files (Easy to update)
├── sections/       # Main page sections (Hero, About, Skills, etc.)
├── App.tsx         # Main application assembly
├── index.css       # Tailwind directives & global styles
└── main.tsx        # Entry point
```

## 🛠️ Getting Started

1. **Clone/Download** the project.
2. **Install Dependencies**:
   ```bash
   npm install
   ```
4. **Set up Contact Form Backend**:
   - Go to the `server` directory: `cd server`
   - Open the `.env` file.
   - Enter your Gmail address: `EMAIL_USER=vimalagowda25@gmail.com`
   - Enter your [Google App Password](https://myaccount.google.com/apppasswords): `EMAIL_PASS=your_16_char_password`
   - Run the full project (Frontend + Backend):
     ```bash
     npm run dev:full
     ```

## 📧 Contact Form Backend
The portfolio includes a Node.js backend using **Express** and **Nodemailer** to send emails.
- **Recipient**: vimalagowda25@gmail.com
- **Format**: Professional HTML & Text emails.
- **Security**: Requires a Google App Password (not your regular Gmail password).

## 🌐 Deployment

### Netlify / Vercel (Recommended)
1. Push the code to a GitHub repository.
2. Link your repository to Netlify or Vercel.
3. The build command is `npm run build` and the output directory is `dist`.

## 👩💻 Customization
To update your personal information, projects, or experience, simply modify the variables in `src/data/portfolioData.ts`. The updates will reflect across the site and in both languages.

---
Created with ❤️ by Antigravity
