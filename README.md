# Timothy Moniaga - Portfolio

My personal portfolio website built with Next.js and Tailwind CSS.

## Todo List

### Phase 1: Foundation
- [x] Remove T3 template boilerplate from homepage
- [x] Set up color scheme and typography
- [ ] Create reusable UI components (Button, Card, Section)
- [ ] Design responsive navigation/header
- [ ] Create footer with social links

### Phase 2: Core Sections
- [x] Hero section (intro, tagline, CTA)
- [ ] About Me section (bio, photo, background)
- [ ] Skills section (technologies, tools)
- [ ] Projects section (showcase with images, descriptions, links)
- [ ] Contact section (form or contact info)

### Phase 3: Content & Polish
- [ ] Add project data (descriptions, images, tech used, links)
- [ ] Write about me content
- [ ] Add resume/CV download option
- [ ] Implement smooth scrolling and animations
- [ ] Ensure mobile responsiveness
- [ ] Add SEO metadata and OpenGraph tags

### Phase 4: Launch
- [ ] Deploy to Vercel
- [ ] Set up custom domain (optional)
- [ ] Test all functionality in production

## Tech Stack

- **Framework**: [Next.js 15](https://nextjs.org) with App Router
- **Styling**: [Tailwind CSS 4](https://tailwindcss.com)
- **Validation**: [Zod](https://zod.dev)

## Getting Started

### Prerequisites
- Node.js 18+
- pnpm (`npm install -g pnpm`)

### Setup

1. **Install dependencies**
   ```bash
   pnpm install
   ```

2. **Run development server**
   ```bash
   pnpm dev
   ```

   Open [http://localhost:3000](http://localhost:3000) to view the site.

## Available Scripts

| Command | Description |
|---------|-------------|
| `pnpm dev` | Start development server with Turbopack |
| `pnpm build` | Build for production |
| `pnpm start` | Start production server |
| `pnpm check` | Run linting and type checking |
| `pnpm format:write` | Format code with Prettier |

## Project Structure

```
src/
├── app/
│   ├── layout.tsx       # Root layout with fonts
│   └── page.tsx         # Homepage
├── styles/
│   └── globals.css      # Global styles & Tailwind theme
└── env.js               # Environment variable validation
```

## Deployment

This project is optimized for deployment on [Vercel](https://vercel.com):

1. Push your code to GitHub
2. Import the repository in Vercel
3. Deploy (no environment variables needed)
