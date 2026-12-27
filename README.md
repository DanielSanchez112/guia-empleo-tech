# Empleo tech: tu guía personalizada con IA

[English](README.en.md)

Siete skills gratuitas que convierten a tu IA en una guía para conseguir trabajo en tecnología. Parten de tu situación, tus horas y lo que ya sabes.

## Úsala en dos minutos

### En cualquier chat, sin instalar nada

1. Descarga la [guía completa](docs/guia-completa.md).
2. Adjúntala en un chat nuevo de ChatGPT, Claude, Gemini u otra IA.
3. Escribe: «Sigue esta guía conmigo. Quiero trabajar en tecnología».

Para una versión más corta y adaptada a ti, descarga el repositorio y abre `docs/index.html` en tu navegador.

### En herramientas que admiten skills

Con [Node.js](https://nodejs.org) 22.20 o posterior:

```bash
npx skills add DanielSanchez112/guia-empleo-tech
```

El instalador [admite](https://github.com/vercel-labs/skills) Claude Code, Codex, Cursor, Gemini CLI y otras herramientas. Envía datos de uso anónimos; para evitarlo, agrega `DISABLE_TELEMETRY=1` antes del comando.

En la aplicación de Claude, incluso en el plan gratuito, puedes [subir](https://support.claude.com/en/articles/12512180-use-skills-in-claude) los archivos de [descargas](docs/descargas). ChatGPT [solo ofrece skills](https://help.openai.com/en/articles/20001066-skills-in-chatgpt) en planes de empresa y educación; en los demás, usa la guía completa.

## Qué puedes pedir

| Di algo como… | Skill |
| --- | --- |
| «Quiero trabajar en tecnología y no sé por dónde empezar» | [empleo-tech](skills/empleo-tech/SKILL.md) |
| «¿Me conviene más QA o datos?» | [elegir-puesto-tech](skills/elegir-puesto-tech/SKILL.md) |
| «Tengo 6 horas por semana para aprender backend» | [plan-de-estudio-tech](skills/plan-de-estudio-tech/SKILL.md) |
| «No tengo experiencia, ¿qué proyecto hago?» | [proyecto-portafolio-tech](skills/proyecto-portafolio-tech/SKILL.md) |
| «Compara mi CV con esta vacante» | [cv-y-perfil-tech](skills/cv-y-perfil-tech/SKILL.md) |
| «¿Esta oferta es una estafa?» | [buscar-vacantes-tech](skills/buscar-vacantes-tech/SKILL.md) |
| «Hazme un simulacro de entrevista» | [entrevistas-tech](skills/entrevistas-tech/SKILL.md) |

Incluye rutas para backend, frontend, AI engineer, análisis de datos, QA, y DevOps y nube. Hay recorridos para empezar de cero, cambiar de carrera, volver tras una pausa, buscar trabajo remoto, subir de nivel o atender una pérdida de empleo.

## Continúa otro día o con otra IA

La IA crea una [ficha de perfil](skills/empleo-tech/references/ficha.md). Guárdala y pégala en tu próxima conversación. No incluyas documentos, dirección, teléfono ni datos confidenciales.

## Límites

- Orienta, pero no garantiza un empleo ni sustituye asesoría legal o fiscal.
- La IA puede equivocarse. Revisa tu CV y comprueba cada vacante.
- Los recursos se revisaron el 27 de diciembre de 2026 y pueden cambiar.
- Las rutas de estudio son una propuesta; compáralas con vacantes de tu país.

## Mejorar el proyecto

Edita solo `skills/`; en `docs/`, `guia-completa.md`, `datos.js` y `descargas/` se generan. Para agregar un puesto, crea `puesto-nombre.md` en `plan-de-estudio-tech`, `proyecto-portafolio-tech` y `entrevistas-tech`, enlázalo en cada `SKILL.md` y agrégalo a las listas de `docs/web.js`. Después ejecuta:

```bash
python3 scripts/construir.py
```

Licencia [MIT](LICENSE): puedes usarlo, cambiarlo y compartirlo. Las letras de la web, Londrina Solid y Chivo, usan la [SIL Open Font License](docs/fuentes).
