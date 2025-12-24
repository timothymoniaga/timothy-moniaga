# Timothy Moniaga - Portfolio

My personal portfolio website built with the T3 Stack.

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
- [ ] Set up PostgreSQL database (if needed for contact form)
- [ ] Configure environment variables for production
- [ ] Deploy to Vercel
- [ ] Set up custom domain (optional)
- [ ] Test all functionality in production

## Tech Stack

- **Framework**: [Next.js 15](https://nextjs.org) with App Router
- **Styling**: [Tailwind CSS 4](https://tailwindcss.com)
- **API**: [tRPC](https://trpc.io) for type-safe APIs
- **Database**: [Drizzle ORM](https://orm.drizzle.team) with PostgreSQL
- **Auth**: [NextAuth.js](https://next-auth.js.org) (available if needed)
- **Validation**: [Zod](https://zod.dev)

## Getting Started

### Prerequisites
- Node.js 18+
- pnpm (`npm install -g pnpm`)
- PostgreSQL database (or use the included Docker script)

### Setup

1. **Install dependencies**
   ```bash
   pnpm install
   ```

2. **Set up environment variables**
   ```bash
   cp .env.example .env
   ```
   Then edit `.env` with your database URL and other secrets.

3. **Start the database** (optional, if using Docker)
   ```bash
   ./start-database.sh
   ```

4. **Push database schema**
   ```bash
   pnpm db:push
   ```

5. **Run development server**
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
| `pnpm db:studio` | Open Drizzle Studio to view database |
| `pnpm db:push` | Push schema changes to database |

## Project Structure

```
src/
├── app/                 # Next.js App Router pages
│   ├── _components/     # Page-specific components
│   ├── api/             # API routes
│   ├── layout.tsx       # Root layout
│   └── page.tsx         # Homepage
├── server/
│   ├── api/             # tRPC routers
│   ├── auth/            # NextAuth configuration
│   └── db/              # Drizzle schema and client
├── styles/
│   └── globals.css      # Global styles
└── trpc/                # tRPC client setup
```

## Deployment

This project is optimized for deployment on [Vercel](https://vercel.com):

1. Push your code to GitHub
2. Import the repository in Vercel
3. Add environment variables in the Vercel dashboard
4. Deploy

For other platforms, see the [T3 deployment guides](https://create.t3.gg/en/deployment).
