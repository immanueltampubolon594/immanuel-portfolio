<div align="center">

# Immanuel Tampubolon — Portfolio

**Engineering AI that works in the real world.**

AI Engineer focused on LLMs, RAG, speech AI and computer vision, backed by software engineering and DevOps skills to take a model from training to a running application.

[![Live Site](https://img.shields.io/badge/Live_Site-immanuel--tampubolon.vercel.app-06B6D4?style=for-the-badge&logo=vercel&logoColor=white)](https://immanuel-tampubolon.vercel.app)
[![Download CV](https://img.shields.io/badge/Download-CV-0EA5E9?style=for-the-badge&logo=adobeacrobatreader&logoColor=white)](https://immanuel-tampubolon.vercel.app/Immanuel_Tampubolon_CV.pdf)

![Next.js](https://img.shields.io/badge/Next.js-000000?style=flat-square&logo=nextdotjs&logoColor=white)
![React](https://img.shields.io/badge/React-20232A?style=flat-square&logo=react&logoColor=61DAFB)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=flat-square&logo=typescript&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-0F172A?style=flat-square&logo=tailwindcss&logoColor=38BDF8)
![Lucide](https://img.shields.io/badge/Lucide_Icons-F56565?style=flat-square&logo=lucide&logoColor=white)
![Vercel](https://img.shields.io/badge/Deployed_on-Vercel-000000?style=flat-square&logo=vercel&logoColor=white)

</div>

---

## About

This is the source code of my personal portfolio. It brings together my AI engineering projects, experience, technical skills and certifications in one place, built as a single-page Next.js app with a sidebar navigation.

I am a final-year Diploma in Computer Technology student at **Institut Teknologi Del**, Indonesia (graduating 2027), open to AI Engineer internships and full-time roles.

## Featured work

| Project | What it does | Highlights |
|---|---|---|
| **CyberGuard AI** (thesis) | Detects AI-generated speech and fraud in Indonesian voice messages | Fine-tuned XLS-R 300M + AASIST · 85.6% accuracy, 0.929 AUC-ROC on 5,181 clips |
| **[Prometheus](https://github.com/immanueltampubolon594/prometheus-ai)** | Developer copilot on a self fine-tuned 7B LLM | Qwen2.5-Coder-7B + QLoRA on an NVIDIA H200 · code tested before delivery (9/9) |
| **VeriClaim AI** | Multimodal RAG fact-checker for Indonesian hoaxes | Two-stage retrieval over 1,500+ TurnBackHoax articles · true / misleading / hoax verdict |
| **[OmniPresence-AI](https://github.com/immanueltampubolon594/OmniPresence-AI)** | Real-time CCTV desk occupancy and posture analytics | YOLOv8-pose + ByteTrack across multiple cameras · ~130 ms stream lag |

More projects (Sentinel, AnomalyGuard, DevPulse, Connect+ and others) are on the **Projects** page of the site.

## Pages

| Page | Contents |
|---|---|
| **Home** | Introduction, role, CV download and contact links |
| **About Me** | Profile, featured project highlights, and thesis seminar gallery |
| **Projects** | Project cards with screenshot galleries, stack and source links |
| **Tech Stack** | Skills grouped by AI and deep learning, backend and frontend, and data and DevOps |
| **Experience & Edu** | Education and organisation experience |
| **Certificates** | Certifications, training and competitions |
| **Contact** | Ways to reach me |

## Built with

| Tool | Used for |
|---|---|
| **Next.js** (App Router) | Framework, routing and production build |
| **React** | UI components and state (active page, galleries, lightbox) |
| **TypeScript** | Type-safe components and data |
| **Tailwind CSS** | Styling, layout and responsive design |
| **Lucide** | Icons |
| **Vercel** | Hosting and automatic deployment on every push to `main` |

## Project structure

```
portfolio-immanuel/
├── public/
│   ├── projects/                     # Project screenshots
│   ├── certificates/                 # Certificate images
│   └── Immanuel_Tampubolon_CV.pdf    # CV served by the "Download CV" button
└── src/
    ├── app/
    │   ├── layout.tsx                # Root layout and fonts
    │   ├── page.tsx                  # Single-page shell, switches sections by tab
    │   └── globals.css
    ├── components/
    │   ├── navigation/               # Sidebar, floating dock, music player
    │   ├── sections/                 # Hero, About, Projects, Skills, Experience, Certificates, Contact
    │   └── ui/                       # Shared UI pieces
    ├── data/
    │   └── portfolioData.ts          # Personal info, links and CV path
    └── lib/
        └── utils.ts
```

## Running locally

Requirements: Node.js 18 or later.

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

To check the production build:

```bash
npm run build
```

## Updating content

- **CV:** replace `public/Immanuel_Tampubolon_CV.pdf` with the new file, keeping the same name. The button picks it up automatically.
- **Personal info and links:** edit `src/data/portfolioData.ts`.
- **Projects:** edit the project list in `src/components/sections/ProjectsSection.tsx` and add screenshots to `public/projects/`.

Every push to `main` is deployed to Vercel automatically.

## Contact

- **Portfolio:** [immanuel-tampubolon.vercel.app](https://immanuel-tampubolon.vercel.app)
- **GitHub:** [@immanueltampubolon594](https://github.com/immanueltampubolon594)
- **LinkedIn:** [Immanuel Tampubolon](https://www.linkedin.com/in/immanuel-tampubolon-4a950840b)
- **Email:** immanueltampubolon594@gmail.com
