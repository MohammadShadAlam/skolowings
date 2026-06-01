# SkoloWings – Next.js Project

Bihar's #1 platform for finding the best schools and shopping for school essentials.

## File Structure

```
skolowings/
├── components/
│   ├── Footer.js          # Shared footer with links, social, app store buttons
│   ├── Navbar.js          # Top navigation with logo, links, CTA
│   ├── ProductCard.js     # Product card for school essentials
│   ├── SchoolCard.js      # School listing card with details
│   └── SearchBar.js       # Search input component (school + city)
├── pages/
│   ├── _app.js            # App wrapper with global styles
│   ├── index.js           # Home page (Frame_13)
│   ├── search.js          # School search/listing page (Frame_100)
│   ├── school-detail.js   # School detail page (Frame_171)
│   └── store.js           # School essentials store (Frame_392)
├── styles/
│   └── globals.css        # Global styles + Tailwind directives
├── next.config.js
├── package.json
├── postcss.config.js
└── tailwind.config.js
```

## Pages

| Page | Route | Figma Frame |
|------|-------|-------------|
| Home | `/` | Frame_13 |
| Search | `/search` | Frame_100 |
| School Detail | `/school-detail` | Frame_171 |
| Store | `/store` | Frame_392 |

## Setup & Run

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build
npm start
```

Open [http://localhost:3000](http://localhost:3000) to view.

## Design Tokens

| Token | Value |
|-------|-------|
| Primary (green) | `#10B981` |
| Primary dark | `#059669` |
| Navy | `#1B2B6B` |
| Navy dark | `#0F1A4A` |
| Font | Inter (Google Fonts) |

## Tech Stack
- **Next.js 14** (Pages Router)
- **React 18**
- **Tailwind CSS 3**
- **Google Maps Embed** (School Detail page)
