"""Generate the public PDF from a JSON snapshot of src/portfolio.ts."""
import json
import sys
from xml.sax.saxutils import escape

from reportlab.lib.colors import HexColor
from reportlab.lib.pagesizes import A4
from reportlab.lib.styles import ParagraphStyle
from reportlab.platypus import Paragraph, SimpleDocTemplate, Spacer

source = json.load(sys.stdin)
profile = source["profile"]
ink, accent, muted = map(HexColor, ("#1d2118", "#4c592e", "#565b4d"))
styles = {
    "name": ParagraphStyle("Name", fontName="Helvetica-Bold", fontSize=29, leading=33, textColor=ink),
    "role": ParagraphStyle("Role", fontName="Helvetica-Oblique", fontSize=14, leading=19, textColor=accent),
    "heading": ParagraphStyle("Heading", fontName="Helvetica-Bold", fontSize=10, leading=15, spaceBefore=10, textColor=accent),
    "text": ParagraphStyle("Text", fontName="Helvetica", fontSize=9.8, leading=13.3, spaceAfter=4, textColor=ink),
    "meta": ParagraphStyle("Meta", fontName="Helvetica", fontSize=9, leading=13.3, textColor=muted),
}
story = []

def add(text, style="text", rich=False):
    story.append(Paragraph(text if rich else escape(text), styles[style]))

add(profile["name"], "name")
add(profile["role"], "role")
add(
    f'<link href="{escape(profile["github"])}">GitHub profile</link> · '
    f'<link href="{escape(profile["linkedin"])}">LinkedIn profile</link>',
    "meta", rich=True,
)
story.append(Spacer(1, 7))
add(profile["intro"])
add("PROFESSIONAL EXPERIENCE", "heading")
for role in source["experience"]:
    add(f'<b>{escape(role["title"])} · {escape(role["company"])}</b> | {escape(role["dates"])}', rich=True)
    add(" ".join(role["details"]))
add("TECHNICAL SKILLS", "heading")
for skill in source["skills"]:
    add(f'<b>{escape(skill["title"])}</b> · {escape(", ".join(skill["tools"]))}', rich=True)
add("SELECTED PROJECTS", "heading")
for project in source["projects"]:
    if project.get("source"):
        continue
    title = escape(project["title"])
    if project.get("repository"):
        title = f'<link href="{escape(project["repository"])}">{title}</link>'
    add(f'<b>{title}</b> · {escape(project["overview"])}', rich=True)
add("EDUCATION, CERTIFICATION AND LANGUAGES", "heading")
education = profile["education"]
add(f'{education["title"]} · {education["university"]} · {education["dates"]}')
add(education["detail"])
add(f'{profile["credential"]["title"]} · {profile["credential"]["date"]}')
add(" / ".join(profile["languages"]))
SimpleDocTemplate(
    f'public/{profile["cv"]}', pagesize=A4, title=f'{profile["name"]} — Public Résumé',
    author=profile["name"], leftMargin=42, rightMargin=42,
    topMargin=38, bottomMargin=38,
).build(story)
