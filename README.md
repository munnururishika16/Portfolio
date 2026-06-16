# Royal Portfolio

A modern, royal-themed personal portfolio for a Computer Science student. Built with HTML, CSS, and vanilla JavaScript.

## Theme

- **Colors:** Deep red and black with glowing accents
- **Style:** Royal, luxurious, bold, fully responsive
- **Fonts:** Cormorant Garamond (display) + Outfit (body)

## Quick Start

1. Open `index.html` in a browser, or run a local server:
   ```bash
   npx serve .
   ```
2. Replace placeholder content with your own:
   - Name, title, tagline, social links
   - About, education, skills, internships, projects
   - Certifications, achievements, contact info
3. Add your photo: replace the `.about-image-placeholder` div with an `<img>` pointing to your image.
4. Add a resume: place your PDF in the project folder and set the "Download Resume" button href to it (e.g. `href="resume.pdf"`).

## Structure

- `index.html` – All sections (Hero, About, Education, Skills, Internships, Projects, Certifications, Achievements, Contact, Footer)
- `styles.css` – Variables, layout, components, responsive rules
- `script.js` – Nav scroll, mobile menu, scroll reveal, smooth scroll, contact form

## Customization

- **Colors:** Edit CSS variables in `:root` (e.g. `--red-deep`, `--red-bright`, `--red-glow`).
- **Contact form:** The form only simulates sending. To make it work, use a service like Formspree, Netlify Forms, or your own backend and set the form `action` and `method`.

## Browser Support

Modern browsers (Chrome, Firefox, Safari, Edge). Uses CSS custom properties, flexbox, grid, and Intersection Observer.
