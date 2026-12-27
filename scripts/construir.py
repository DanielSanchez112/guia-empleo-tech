#!/usr/bin/env python3
"""Valida skills/ y genera la versión para pegar, los datos de la web y los ZIP.

Uso: python3 scripts/construir.py            genera docs/
     python3 scripts/construir.py --revisar  falla si algo es inválido o docs/ está desactualizado
"""
import io, json, re, sys, zipfile
from pathlib import Path

RAIZ = Path(__file__).resolve().parent.parent
SKILLS, DOCS = RAIZ / "skills", RAIZ / "docs"
ORDEN = ["empleo-tech", "elegir-puesto-tech", "plan-de-estudio-tech", "proyecto-portafolio-tech",
         "cv-y-perfil-tech", "buscar-vacantes-tech", "entrevistas-tech"]
CON_PUESTOS = ["plan-de-estudio-tech", "proyecto-portafolio-tech", "entrevistas-tech"]
INTRO = """# Guía de empleo en tecnología / Tech career guide

Instrucciones para la IA: actúa como guía de empleo siguiendo los archivos de abajo. Empieza por `empleo-tech/SKILL.md`. Cuando un archivo mencione otro, búscalo en este mismo texto. Responde en el idioma de la persona y haz el diagnóstico antes de dar un plan.

Instructions for the AI: act as a career guide using the files below. Start with `empleo-tech/SKILL.md`. When a file mentions another, find it in this same text. The files are in Spanish; reply in the person's language and run the diagnosis before giving a plan.
"""


def validar():
    errores, puestos = [], {}
    if sorted(ORDEN) != sorted(p.name for p in SKILLS.iterdir() if p.is_dir()):
        errores.append("ORDEN no coincide con las carpetas de skills/")
    for d in sorted(p for p in SKILLS.iterdir() if p.is_dir()):
        texto = (d / "SKILL.md").read_text(encoding="utf-8")
        cab = re.match(r"---\n(.*?)\n---\n", texto, re.S)
        campos = dict(l.split(": ", 1) for l in cab[1].splitlines()) if cab else {}
        desc = campos.get("description", "").strip('"')
        if campos.get("name") != d.name or not re.fullmatch(r"[a-z0-9]+(-[a-z0-9]+)*", d.name) or len(d.name) > 64:
            errores.append(f"{d.name}: name inválido o distinto de la carpeta")
        if not 1 <= len(desc) <= 1024:
            errores.append(f"{d.name}: description debe tener de 1 a 1024 caracteres")
        if len(texto.splitlines()) >= 500:
            errores.append(f"{d.name}: SKILL.md supera 500 líneas")
        enlazados = set()
        for f in d.rglob("*.md"):
            for destino in re.findall(r"\]\((?!https?://)([^)#]+)", f.read_text(encoding="utf-8")):
                ruta = (f.parent / destino).resolve()
                enlazados.add(ruta)
                if not ruta.is_file() or d.resolve() not in ruta.parents:
                    errores.append(f"{f.relative_to(RAIZ)}: enlace roto o fuera de la skill: {destino}")
        for f in (d / "references").glob("*.md"):
            if f.resolve() not in enlazados:
                errores.append(f"{f.relative_to(RAIZ)}: ninguna parte de la skill lo enlaza")
        puestos[d.name] = {f.name for f in d.glob("references/puesto-*.md")}
    if len({frozenset(puestos.get(s, ())) for s in CON_PUESTOS}) != 1:
        errores.append("Cada puesto necesita archivo en: " + ", ".join(CON_PUESTOS))
    return errores


def archivos_skill(nombre):
    d = SKILLS / nombre
    return [d / "SKILL.md", *sorted(d.glob("references/*.md"))]


def generar():
    archivos = {str(f.relative_to(SKILLS).as_posix()): f.read_text(encoding="utf-8")
                for s in ORDEN for f in archivos_skill(s)}
    completa = INTRO + "".join(f"\n\n===== ARCHIVO: {r} =====\n\n{t.strip()}\n" for r, t in archivos.items())
    datos = json.dumps({"intro": INTRO, "orden": ORDEN, "archivos": archivos}, ensure_ascii=False, indent=0)
    salida = {"guia-completa.md": completa.encode(), "datos.js": f"window.GUIA = {datos};\n".encode()}
    for s in ORDEN:
        buf = io.BytesIO()
        with zipfile.ZipFile(buf, "w") as z:  # sin compresión y con fecha fija: mismo resultado en cualquier equipo
            for f in archivos_skill(s):
                z.writestr(zipfile.ZipInfo(f.relative_to(SKILLS).as_posix(), (2020, 1, 1, 0, 0, 0)), f.read_bytes())
        salida[f"descargas/{s}.zip"] = buf.getvalue()
    return salida


if __name__ == "__main__":
    errores = validar()
    if not errores:
        for nombre, contenido in generar().items():
            ruta = DOCS / nombre
            if "--revisar" in sys.argv:
                if not ruta.is_file() or ruta.read_bytes() != contenido:
                    errores.append(f"docs/{nombre} está desactualizado: ejecuta python3 scripts/construir.py")
            else:
                ruta.parent.mkdir(parents=True, exist_ok=True)
                ruta.write_bytes(contenido)
    print("\n".join(errores) or "Todo en orden")
    sys.exit(bool(errores))
