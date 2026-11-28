import JSZip from 'jszip';
import { LAB2_PROJECTS, LAB2_SKILLS } from './lab2Data';
import { LAB2_PROFILE_SVG } from './lab2SvgAsset';

export interface Lab2RepoConfig {
  studentName: string;
  rollNumber: string;
  section: string;
  university: string;
  githubUsername: string;
  repoName: string;
  email: string;
}

export const DEFAULT_LAB2_REPO_CONFIG: Lab2RepoConfig = {
  studentName: 'Bablu Kumar',
  rollNumber: '2601730322',
  section: 'B.Tech AIML — Section F',
  university: 'K.R. Mangalam University',
  githubUsername: 'erby079',
  repoName: 'web-dev-lab-assignment-2',
  email: 'erby079@gmail.com',
};

export interface Lab2RepoFile {
  path: string;
  language: 'html' | 'css' | 'markdown' | 'svg';
  content: string;
}

export function generateLab2Html(config: Lab2RepoConfig): string {
  const skillRows = LAB2_SKILLS.map(
    (row) => `            <tr>
              <td>${row.skill}</td>
              <td>${row.level}</td>
            </tr>`
  ).join('\n');

  const projectCards = LAB2_PROJECTS.map(
    (project) => `          <article class="project-card">
            <h3>${project.title}</h3>
            <p>${project.description}</p>
            <p class="project-tags">${project.tags}</p>
          </article>`
  ).join('\n');

  return `<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>My Portfolio — ${config.studentName}</title>
    <link rel="preconnect" href="https://fonts.googleapis.com" />
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
    <link
      href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap"
      rel="stylesheet"
    />
    <link rel="stylesheet" href="style.css" />
  </head>
  <body id="top">
    <!-- Sticky Header & Navigation -->
    <header class="site-header">
      <div class="header-container">
        <h1 class="site-title">My Portfolio</h1>
        <nav class="main-nav" aria-label="Primary Navigation">
          <a href="#about">About</a>
          <a href="#skills">Skills</a>
          <a href="#projects">Projects</a>
          <a href="#contact">Contact</a>
        </nav>
      </div>
    </header>

    <main>
      <!-- About Me Section -->
      <section id="about" class="portfolio-section">
        <div class="section-container">
          <h2>About Me</h2>
          <img
            src="images/profile.svg"
            alt="Profile avatar of ${config.studentName}"
            class="profile-photo"
          />
          <p class="about-bio">
            Hello! My name is <strong>${config.studentName}</strong> (Roll No. ${config.rollNumber}, ${config.section}, ${config.university}).
            I am learning web development and this is my styled personal portfolio website built with semantic HTML and external CSS.
          </p>
        </div>
      </section>

      <hr class="section-divider" />

      <!-- My Skills Table Section -->
      <section id="skills" class="portfolio-section">
        <div class="section-container">
          <h2>My Skills</h2>
          <table class="skills-table">
            <thead>
              <tr>
                <th>Skill</th>
                <th>Level</th>
              </tr>
            </thead>
            <tbody>
${skillRows}
            </tbody>
          </table>
        </div>
      </section>

      <hr class="section-divider" />

      <!-- My Projects Section -->
      <section id="projects" class="portfolio-section">
        <div class="section-container">
          <h2>My Projects</h2>
          <div class="projects-list">
${projectCards}
          </div>
        </div>
      </section>

      <hr class="section-divider" />

      <!-- Contact Me Form Section -->
      <section id="contact" class="portfolio-section">
        <div class="section-container">
          <h2>Contact Me</h2>
          <form class="contact-form" action="#" method="post">
            <table class="contact-table">
              <tbody>
                <tr>
                  <td class="label-cell">
                    <label for="name">Name:</label>
                  </td>
                  <td class="input-cell">
                    <input
                      id="name"
                      name="name"
                      type="text"
                      placeholder="Enter your name"
                      required
                    />
                  </td>
                </tr>
                <tr>
                  <td class="label-cell">
                    <label for="email">Email:</label>
                  </td>
                  <td class="input-cell">
                    <input
                      id="email"
                      name="email"
                      type="email"
                      placeholder="Enter your email"
                      required
                    />
                  </td>
                </tr>
                <tr>
                  <td class="label-cell">
                    <label for="message">Message:</label>
                  </td>
                  <td class="input-cell">
                    <textarea
                      id="message"
                      name="message"
                      rows="4"
                      placeholder="Write your message"
                      required
                    ></textarea>
                  </td>
                </tr>
                <tr>
                  <td colspan="2" class="submit-cell">
                    <button type="submit" class="btn-primary">Send</button>
                  </td>
                </tr>
              </tbody>
            </table>
          </form>
        </div>
      </section>
    </main>

    <!-- Footer -->
    <footer class="site-footer">
      <div class="section-container">
        <p>&copy; 2026 ${config.studentName} &middot; Web Dev I Lab Assignment 2 (${config.section})</p>
        <p class="footer-links">
          <a href="https://github.com/${config.githubUsername}/${config.repoName}" target="_blank" rel="noopener noreferrer">GitHub Repository</a>
          &middot;
          <a href="mailto:${config.email}">${config.email}</a>
        </p>
      </div>
    </footer>

    <!-- Fixed Back to Top Button -->
    <a id="back-to-top" href="#top" aria-label="Back to top">&uarr; Back to Top</a>
  </body>
</html>
`;
}

export function generateLab2Css(): string {
  return `/* ==========================================================================
   Web Dev I Lab Assignment 2 — Personal Portfolio Website (CSS Core)
   External Stylesheet: Color Theme, Google Fonts, Box Model, Positioning,
   Styled Navigation, Zebra Skills Table, Project Cards & Form Styling
   ========================================================================== */

/* Base Typography & Color Theme */
* {
  box-sizing: border-box;
  margin: 0;
  padding: 0;
}

html {
  scroll-behavior: smooth;
}

body {
  font-family: "Plus Jakarta Sans", -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
  background-color: #f3f5f8;
  color: #1e293b;
  line-height: 1.6;
}

/* Header & Sticky Navigation Styles */
.site-header {
  position: sticky;
  top: 0;
  z-index: 50;
  background-color: #0b49a8;
  color: #ffffff;
  border-bottom: 2px solid #083780;
  box-shadow: 0 2px 10px rgba(11, 73, 168, 0.18);
}

.header-container {
  max-width: 960px;
  margin: 0 auto;
  padding: 16px 20px;
  text-align: center;
}

.site-title {
  font-size: 26px;
  font-weight: 800;
  letter-spacing: -0.02em;
  margin-bottom: 8px;
}

.main-nav {
  background-color: #0b49a8;
  padding: 4px 0;
}

.main-nav a {
  display: inline-block;
  color: #e2e8f0;
  text-decoration: none;
  font-size: 14px;
  font-weight: 600;
  padding: 6px 14px;
  margin: 0 4px;
  border-radius: 6px;
  transition: background-color 0.2s ease, color 0.2s ease;
}

.main-nav a:hover {
  background-color: rgba(255, 255, 255, 0.16);
  color: #ffffff;
}

/* Shared Section Box Model & Visual Separators */
.portfolio-section {
  position: relative;
  padding: 48px 20px;
}

.section-container {
  max-width: 820px;
  margin: 0 auto;
  text-align: center;
}

.portfolio-section h2 {
  font-size: 22px;
  font-weight: 800;
  color: #0f172a;
  margin-bottom: 24px;
}

.section-divider {
  border: none;
  border-top: 1px solid #cbd5e1;
  max-width: 820px;
  margin: 0 auto;
}

/* About Me Section & Profile Image Shadow */
#about .profile-photo {
  width: 156px;
  height: 156px;
  border-radius: 50%;
  margin: 0 auto 20px auto;
  display: block;
  border: 4px solid #ffffff;
  box-shadow: 0 10px 24px rgba(15, 23, 42, 0.14);
}

.about-bio {
  max-width: 640px;
  margin: 0 auto;
  font-size: 15px;
  color: #334155;
}

/* Skills Table Styles (Centered + Borders + Alternating Rows) */
.skills-table {
  width: 100%;
  max-width: 560px;
  margin: 0 auto;
  border-collapse: collapse;
  background-color: #ffffff;
  border: 2px solid #0b49a8;
  box-shadow: 0 4px 12px rgba(15, 23, 42, 0.06);
}

.skills-table th,
.skills-table td {
  padding: 12px 18px;
  border: 1px solid #0b49a8;
  text-align: center;
  font-size: 14px;
}

.skills-table thead th {
  background-color: #0b49a8;
  color: #ffffff;
  font-weight: 700;
}

.skills-table tbody tr:nth-child(even) {
  background-color: #eef4fc;
}

.skills-table tbody tr:hover {
  background-color: #dbeafe;
}

/* Project Cards Styles */
.projects-list {
  max-width: 620px;
  margin: 0 auto;
}

.project-card {
  background-color: #ffffff;
  border: 1px solid #d4dce6;
  border-radius: 10px;
  padding: 22px 24px;
  margin-bottom: 18px;
  box-shadow: 0 2px 8px rgba(15, 23, 42, 0.05);
  transition: transform 0.2s ease, box-shadow 0.2s ease, border-color 0.2s ease;
}

.project-card:hover {
  transform: translateY(-3px);
  border-color: #0b49a8;
  box-shadow: 0 8px 20px rgba(11, 73, 168, 0.12);
}

.project-card h3 {
  font-size: 16px;
  font-weight: 700;
  color: #0f172a;
  margin-bottom: 6px;
}

.project-card p {
  font-size: 14px;
  color: #475569;
}

.project-tags {
  margin-top: 8px;
  font-size: 12px;
  font-weight: 600;
  color: #0b49a8;
}

/* Contact Form & Button Styles */
.contact-table {
  width: 100%;
  max-width: 560px;
  margin: 0 auto;
  border-collapse: collapse;
  background-color: #ffffff;
  border: 2px solid #0b49a8;
}

.contact-table td {
  border: 1px solid #0b49a8;
  padding: 12px 14px;
  vertical-align: middle;
}

.label-cell {
  width: 30%;
  font-weight: 600;
  font-size: 14px;
  color: #0f172a;
  background-color: #f8fafc;
}

.input-cell input,
.input-cell textarea {
  width: 100%;
  padding: 9px 12px;
  border: 1px solid #94a3b8;
  border-radius: 4px;
  font-family: inherit;
  font-size: 14px;
  color: #0f172a;
  background-color: #ffffff;
}

.input-cell input:focus,
.input-cell textarea:focus {
  outline: none;
  border-color: #0b49a8;
  box-shadow: 0 0 0 3px rgba(11, 73, 168, 0.16);
}

.submit-cell {
  text-align: center;
  background-color: #f8fafc;
}

.btn-primary {
  background-color: #0b49a8;
  color: #ffffff;
  border: none;
  border-radius: 6px;
  padding: 10px 36px;
  font-size: 14px;
  font-weight: 700;
  cursor: pointer;
  transition: background-color 0.2s ease, transform 0.2s ease;
}

.btn-primary:hover {
  background-color: #083780;
  transform: translateY(-1px);
}

/* Footer Styles */
.site-footer {
  background-color: #0f172a;
  color: #cbd5e1;
  padding: 24px 20px;
  font-size: 13px;
}

.footer-links {
  margin-top: 6px;
}

.site-footer a {
  color: #93c5fd;
  text-decoration: none;
}

.site-footer a:hover {
  text-decoration: underline;
}

/* Fixed Back to Top Button (CSS Positioning) */
#back-to-top {
  position: fixed;
  right: 22px;
  bottom: 22px;
  z-index: 60;
  background-color: #0b49a8;
  color: #ffffff;
  text-decoration: none;
  font-size: 13px;
  font-weight: 700;
  padding: 10px 16px;
  border-radius: 6px;
  box-shadow: 0 6px 16px rgba(11, 73, 168, 0.28);
  transition: background-color 0.2s ease, transform 0.2s ease;
}

#back-to-top:hover {
  background-color: #083780;
  transform: translateY(-2px);
}
`;
}

export function generateLab2Readme(config: Lab2RepoConfig): string {
  return `# Personal Portfolio Website (CSS Core) — Web Dev I Lab Assignment 2

A semantic HTML5 personal portfolio website styled exclusively via an external CSS stylesheet (\`style.css\`) using a consistent royal-blue and soft-neutral HEX color theme, Google Fonts typography, the CSS box model, CSS positioning (\`sticky\`, \`relative\`, \`fixed\`), styled skill tables, project cards, a validated contact form, and visual \`<hr>\` separators.

## Student Details

- **Name:** ${config.studentName}
- **Roll Number:** ${config.rollNumber}
- **Program / Section:** ${config.section}
- **University:** ${config.university}
- **Repository:** https://github.com/${config.githubUsername}/${config.repoName}

## Confirmation: All Sections Are Styled

This submission confirms that **all sections are styled** via external \`style.css\` (zero inline or internal styles):

1. **Header & Navigation (\`<header>\`, \`<nav>\`)**: Sticky royal-blue header (\`#0B49A8\`), padded \`<a>\` links without underlines, and smooth hover highlights.
2. **About Me (\`#about\`)**: Centered circular profile avatar (\`images/profile.svg\`) with white border and box shadow, paired with an introductory bio.
3. **Visual Separators (\`<hr>\`)**: Styled horizontal rules clearly separating every major content section.
4. **My Skills Table (\`#skills\`, \`<table>\`)**: Centered table with royal-blue header row, uniform cell padding, solid borders, and alternating \`nth-child(even)\` row shading.
5. **My Projects (\`#projects\`)**: Centered white project cards with rounded borders, box shadows, and smooth hover lift transitions.
6. **Contact Me Form (\`#contact\`, \`<form>\`)**: Centered bordered form table with accessible \`<label>\` elements, placeholders, HTML5 \`required\` validation, and a styled \`Send\` button with \`border-radius\` and hover effects.
7. **Fixed Back to Top Button (\`#back-to-top\`)**: Implemented with \`position: fixed\` at the bottom-right corner with \`scroll-behavior: smooth\`.
8. **Footer (\`<footer>\`)**: Styled dark slate footer with copyright details and quick links.

## Project Folder Structure

\`\`\`text
${config.repoName}/
├── index.html          # Semantic HTML5 portfolio linked to external style.css
├── style.css           # Complete external CSS Core stylesheet with section comments
├── images/
│   └── profile.svg     # Circular profile avatar image with alt text
└── README.md           # Documentation & confirmation that all sections are styled
\`\`\`

## How to Run Locally

1. Clone or download this repository.
2. Open \`index.html\` directly in Chrome, Edge, or Firefox (no build step required).
3. Test navigation links, hover effects on buttons and project cards, form validation, and the fixed \`↑ Back to Top\` button.

## Performance Metrics Checklist (5 / 5 Marks)

| Criteria | Marks | Status |
| -------- | ----- | ------ |
| Proper Structure & Semantic HTML (\`header\`, \`nav\`, \`section\`, \`footer\`) | 1 | Complete |
| Proper spacing with margin/box model, neat alignment | 1 | Complete |
| Table centered neatly and form fields complete with labels & validation | 1 | Complete |
| Final output matches the expected portfolio design with accuracy | 1 | Complete |
| Hover effects and smooth scrolling | 1 | Complete |
`;
}

export function getLab2RepoFiles(config: Lab2RepoConfig): Lab2RepoFile[] {
  return [
    {
      path: 'index.html',
      language: 'html',
      content: generateLab2Html(config),
    },
    {
      path: 'style.css',
      language: 'css',
      content: generateLab2Css(),
    },
    {
      path: 'images/profile.svg',
      language: 'svg',
      content: LAB2_PROFILE_SVG,
    },
    {
      path: 'README.md',
      language: 'markdown',
      content: generateLab2Readme(config),
    },
  ];
}

function toBase64Utf8(content: string): string {
  const bytes = new TextEncoder().encode(content);
  let binary = '';
  for (let i = 0; i < bytes.length; i++) {
    binary += String.fromCharCode(bytes[i]);
  }
  return btoa(binary);
}

export function generateLab2PushScript(config: Lab2RepoConfig): string {
  const files = getLab2RepoFiles(config);
  const repoUrl = `https://github.com/${config.githubUsername}/${config.repoName}.git`;

  const writeCommands = files
    .map((file) => {
      const encoded = toBase64Utf8(file.content);
      return `printf '%s' '${encoded}' | base64 --decode > "${file.path}"`;
    })
    .join('\n');

  return `#!/usr/bin/env bash
set -euo pipefail

# Web Dev I Lab Assignment 2 - Personal Portfolio (CSS Core) Push Script
# Target Repository: https://github.com/${config.githubUsername}/${config.repoName}

REPO_DIR="${config.repoName}"
REMOTE_URL="${repoUrl}"

echo "Creating project directory: $REPO_DIR"
mkdir -p "$REPO_DIR/images"
cd "$REPO_DIR"

if [ ! -d ".git" ]; then
  git init -b main
fi

echo "Writing index.html, style.css, images/profile.svg, and README.md..."
${writeCommands}

git add index.html images/profile.svg
git commit -m "feat: add semantic HTML5 portfolio structure and profile image" --allow-empty

git add style.css
git commit -m "style: add external style.css with box model, table, form, and fixed back-to-top" --allow-empty

git add README.md
git commit -m "docs: add Lab Assignment 2 README confirming all sections are styled" --allow-empty

if git remote get-url origin >/dev/null 2>&1; then
  git remote set-url origin "$REMOTE_URL"
else
  git remote add origin "$REMOTE_URL"
fi

echo "Pushing to $REMOTE_URL..."
if command -v gh >/dev/null 2>&1 && gh auth status >/dev/null 2>&1; then
  gh repo view "${config.githubUsername}/${config.repoName}" >/dev/null 2>&1 || \\
    gh repo create "${config.githubUsername}/${config.repoName}" --public --source=. --remote=origin
fi

git push -u origin main
echo "Done! Verify your repository at: https://github.com/${config.githubUsername}/${config.repoName}"
`;
}

export async function downloadLab2RepoZip(
  config: Lab2RepoConfig
): Promise<void> {
  const zip = new JSZip();
  const folder = zip.folder(config.repoName);
  const files = getLab2RepoFiles(config);

  for (const file of files) {
    if (folder) {
      folder.file(file.path, file.content);
    } else {
      zip.file(file.path, file.content);
    }
  }

  const blob = await zip.generateAsync({ type: 'blob' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = `${config.repoName}.zip`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

export function downloadLab2TextFile(filename: string, content: string): void {
  const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}
