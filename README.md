# Content Engine PRO

Premium Local AI Content Engine powered by Codex CLI.

Generate cinematic Arabic carousels, brand-aware content systems, export-ready social posts, and AI-assisted creative workflows — all from a local desktop interface.

---

![Content Engine PRO](docs/screenshot-dashboard.png)

---

## Overview

Content Engine PRO is a premium local-first creative workspace designed for creators, designers, marketers, agencies, and AI-powered content teams.

It transforms simple prompts into structured, visually polished Arabic carousel projects while keeping brand identity, tone of voice, colors, typography, and export logic consistent across the workflow.

The project is built as a local desktop-style web interface that works with Codex CLI, making it easier to control AI content generation without relying only on terminal commands.

---

## What It Does

- Generates Arabic RTL carousel concepts.
- Builds slide-by-slide storytelling structures.
- Uses brand identity settings to guide style and tone.
- Produces local output files for preview and export.
- Helps manage AI creative workflows from one dashboard.
- Supports a cinematic dark interface for premium content production.

---

## Features

### AI Carousel Engine

Generate professional Arabic carousel projects with:

- Strong hooks
- Slide-by-slide structure
- Educational content flow
- Visual direction
- CTA slide
- Export-ready output

### Brand Identity System

Create reusable brand profiles including:

- Brand name
- Niche
- Audience
- Language style
- Platform targeting
- Primary color
- Accent color
- Background color
- Typography direction
- Design personality
- Logo position

### Cinematic Local UI

A premium dark local interface designed for creative workflows:

- RTL-friendly layout
- Brand sidebar
- Editable identity modal
- Prompt input area
- Live output panel
- Generated files preview
- Export management

### Output Management

Generated files are stored locally and can be reviewed from the interface:

- HTML carousel outputs
- PNG-ready slide previews
- Local files in `outputs/`
- System outputs modal
- Export preview workflow

### Arabic RTL Support

Built with Arabic content production in mind:

- Arabic-first copywriting
- RTL UI behavior
- Arabic carousel structures
- Social media tone presets
- Clean typography hierarchy

---

## Screenshots

### Dashboard

![Dashboard](docs/screenshot-dashboard.png)

### Brand Identity Editor

![Brand Identity](docs/brand-system.png)

### Carousel Output Preview

![Carousel Preview](docs/carousel-preview.png)

### System Outputs

![System Outputs](docs/system-outputs.png)

---

## Example Output

The system can generate a complete Arabic carousel such as:

> الأسود ولا الأبيض؟ الفرق الحقيقي في العمارة

Including:

- Hook slide
- Problem slide
- Explanation slide
- Practical guide slide
- Save/share slide
- CTA slide

---

## Stack

- Node.js
- Vanilla JavaScript
- Native local server
- HTML/CSS renderer
- Codex CLI workflow
- Local file system output
- RTL Arabic content structure

---

## Requirements

- Node.js 18+
- Codex CLI installed locally
- A local terminal environment
- macOS, Windows, or Linux

---

## Run Locally

```bash
npm install
npm run ui
```

Open:

```text
http://127.0.0.1:8787
```

To run on another port:

```bash
PORT=3030 npm run ui
```

Then open:

```text
http://localhost:3030
```

---

## Basic Usage

1. Open the local interface.
2. Create or edit a brand identity.
3. Write your content request in the prompt box.
4. Run the generation workflow.
5. Review the generated response.
6. Open system outputs.
7. Export or preview the generated carousel files.

Example prompt:

```text
صمم كاروسيل عن الفرق بين الأسود والأبيض في التصميم المعماري
```

Another example:

```text
اعمل كاروسيل 6 شرائح عن أدوات الذكاء الاصطناعي للمصممين
```

---

## Project Structure

```text
.
├── AGENTS.md
├── package.json
├── ui/
│   ├── server.js
│   └── public/
│       ├── index.html
│       ├── styles.css
│       └── app.js
├── .codex/
│   └── skills/
├── .auto-memory/
│   ├── creator-profile.md
│   ├── active-profile.txt
│   └── profiles/
├── brand-assets/
├── outputs/
└── docs/
    └── screenshot-dashboard.png
```

---

## Privacy Notes

This public release should not include private user data.

Before publishing your own version, remove:

- API keys
- `.env` files
- Personal logos
- Private client data
- Chat history
- Local generated outputs
- Sensitive brand profiles
- Private screenshots

Recommended `.gitignore`:

```gitignore
node_modules
.DS_Store
.env
.env.local
logs
outputs
memory
.auto-memory/chat-history.json
```

---

## Recommended Repository Description

```text
Premium AI Content Engine with cinematic Arabic carousel generation, brand-aware workflows, Codex CLI integration, and export-ready content automation.
```

Recommended topics:

```text
ai
codex
carousel
arabic
rtl
content-engine
creative-tools
automation
ui
marketing
nodejs
```

---

## Use Cases

- Arabic carousel creation
- AI-powered content systems
- Design and marketing workflows
- Social media agencies
- Local AI production tools
- Creative direction systems
- Prompt-based content automation

---

## Roadmap

- Multi-brand workspace
- More export presets
- Built-in carousel template library
- Image generation workflow
- Advanced prompt presets
- More platform-specific formats
- Better output browser
- One-click ZIP export

---

## Vision

Content Engine PRO is not just a design tool.

It is a local AI-powered creative operating system focused on Arabic-first content creation, brand-aware generation, cinematic presentation, and export-ready social media workflows.

---

## License

MIT License
