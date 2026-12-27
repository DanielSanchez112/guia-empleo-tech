# Tech career guide, personalized with AI

[Español](README.md)

Seven free skills that turn your AI into a guide for getting a job in tech. They adapt to your situation, your available hours and what you already know.

The files are written in Spanish. Your AI is told to reply in your language, so you can use them in English.

## Start in two minutes

### In any chat, with nothing to install

1. Download the [full guide](docs/guia-completa.md).
2. Attach it to a new chat in ChatGPT, Claude, Gemini or another AI.
3. Write: “Follow this guide with me in English. I want to work in tech.”

For a shorter version adapted to you, download the repository and open `docs/index.html` in your browser.

### In tools that support skills

With [Node.js](https://nodejs.org) 22.20 or later:

```bash
npx skills add DanielSanchez112/guia-empleo-tech
```

The installer [supports](https://github.com/vercel-labs/skills) Claude Code, Codex, Cursor, Gemini CLI and other tools. It sends anonymous usage data; add `DISABLE_TELEMETRY=1` before the command to turn that off.

In the Claude app, including the free plan, you can [upload](https://support.claude.com/en/articles/12512180-use-skills-in-claude) the files in [descargas](docs/descargas). ChatGPT [offers skills only](https://help.openai.com/en/articles/20001066-skills-in-chatgpt) on business and education plans; on other plans, use the full guide.

## What you can ask

| Say something like… | Skill |
| --- | --- |
| “I want to work in tech and don't know where to start” | [empleo-tech](skills/empleo-tech/SKILL.md) |
| “Is QA or data a better fit for me?” | [elegir-puesto-tech](skills/elegir-puesto-tech/SKILL.md) |
| “I have 6 hours a week to learn backend” | [plan-de-estudio-tech](skills/plan-de-estudio-tech/SKILL.md) |
| “I have no experience. What project should I build?” | [proyecto-portafolio-tech](skills/proyecto-portafolio-tech/SKILL.md) |
| “Compare my resume with this job ad” | [cv-y-perfil-tech](skills/cv-y-perfil-tech/SKILL.md) |
| “Is this job offer a scam?” | [buscar-vacantes-tech](skills/buscar-vacantes-tech/SKILL.md) |
| “Give me a mock interview” | [entrevistas-tech](skills/entrevistas-tech/SKILL.md) |

Study paths cover backend, frontend, AI engineering, data analysis, QA, and DevOps and cloud.

## Continue another day or with another AI

Your AI creates a [profile](skills/empleo-tech/references/ficha.md). Save it and paste it into your next conversation. Leave out ID numbers, your address, your phone and confidential data.

## Limits

- It offers guidance. It can't guarantee a job or replace legal or tax advice.
- AI makes mistakes. Review your resume and check every job ad.
- Resources were checked on December 27, 2026 and may change.
- The study paths are suggestions; compare them with job ads in your country.

## Contribute

Edit `skills/`, then run `python3 scripts/construir.py` to regenerate `guia-completa.md`, `datos.js` and `descargas/` in `docs/`. [MIT license](LICENSE); the web fonts, Londrina Solid and Chivo, use the [SIL Open Font License](docs/fuentes).
