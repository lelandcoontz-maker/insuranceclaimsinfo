"""Layout for the five long PDF guides. Used by generate_all_guides.py.

body_text() keeps the line breaks in its text: sample letters (text starting
with "[Date") are drawn as letters in a box, "Column A: ..." lists as a table.
"""
import re
from xml.sax.saxutils import escape

from reportlab.lib import colors
from reportlab.lib.pagesizes import letter
from reportlab.lib.styles import ParagraphStyle
from reportlab.platypus import (
    BaseDocTemplate, CondPageBreak, Frame, HRFlowable, KeepTogether, ListFlowable,
    ListItem, PageBreak, PageTemplate, Paragraph, Spacer, Table, TableStyle,
)

NAVY = colors.HexColor('#1F3964')
TEXT = colors.HexColor('#333333')
GRAY = colors.HexColor('#666666')
PALE = colors.HexColor('#EFF4FB')
RULE = colors.HexColor('#C9D3E3')
MARGIN = 72
WIDTH = letter[0] - 2 * MARGIN


def _style(name, **kw):
    base = dict(fontName='Helvetica', fontSize=11, leading=15.5, textColor=TEXT, spaceAfter=9)
    base.update(kw)
    return ParagraphStyle(name, **base)


def _bold(name, size, **kw):
    return _style(name, fontName='Helvetica-Bold', fontSize=size, leading=size * 1.25,
                  textColor=NAVY, **kw)


BODY = _style('body')
ITEM = _style('item', spaceAfter=3)
CHAPTER = _bold('chapter', 18, spaceBefore=22, spaceAfter=10, keepWithNext=1)
SECTION = _bold('section', 13, spaceBefore=12, spaceAfter=6, keepWithNext=1)
BOX_HEAD = _bold('boxhead', 11.5, spaceAfter=4)
BOX = _style('box', spaceAfter=0)
LETTER = _style('letter', fontSize=10.5, leading=14.5, spaceAfter=9)
LETTER_ITEM = _style('letteritem', fontSize=10.5, leading=14.5, spaceAfter=3, leftIndent=16,
                     firstLineIndent=-12)
LETTER_SUBJECT = _style('subject', fontName='Helvetica-Bold', fontSize=10.5, leading=14.5)
CELL = _style('cell', fontSize=9.5, leading=12.5, spaceAfter=0)
CELL_HEAD = _style('cellhead', fontName='Helvetica-Bold', fontSize=9.5, leading=12.5,
                   spaceAfter=0, textColor=NAVY)


def _p(text, style):
    return Paragraph(escape(text), style)


def _grid(rows, widths):
    t = Table([[_p(a, CELL_HEAD), _p(b, CELL)] for a, b in rows], colWidths=widths)
    t.setStyle(TableStyle([
        ('GRID', (0, 0), (-1, -1), 0.5, RULE),
        ('BACKGROUND', (0, 0), (0, -1), PALE),
        ('VALIGN', (0, 0), (-1, -1), 'TOP'),
        ('TOPPADDING', (0, 0), (-1, -1), 4),
        ('BOTTOMPADDING', (0, 0), (-1, -1), 5),
    ]))
    return t


class InsuranceGuidePDF:
    def __init__(self, title, subtitle):
        self.title, self.subtitle = title, subtitle
        self.story, self.chapter, self.pages = [], 0, None

    # ---- standard pages -------------------------------------------------
    def cover_page(self):
        self.story += [
            Spacer(1, 110),
            _p(self.title, _bold('cover', 28, spaceAfter=14)),
            _p(self.subtitle, _style('sub', fontSize=14, leading=19, textColor=GRAY, spaceAfter=26)),
            HRFlowable(width='100%', thickness=2, color=NAVY, spaceAfter=16),
            _p('By Leland Coontz', _bold('by', 12, spaceAfter=4)),
            _p('California Licensed Public Adjuster', _style('g1', textColor=GRAY, spaceAfter=2)),
            _p('insuranceclaimsinfo.com', _style('g2', textColor=GRAY)),
            PageBreak(),
        ]

    def disclaimer_page(self):
        self.story.append(_p('Important Disclaimer', _bold('disc', 16, spaceAfter=12)))
        for t in (
            "This guide is provided for educational and informational purposes only. It is not legal advice. "
            "The information contained in this guide is based on the author's professional experience as a "
            "California Licensed Public Adjuster and may not apply to your specific situation or state.",
            "Insurance policies, state regulations, and case law vary significantly from state to state and "
            "change over time. Always consult with a licensed public adjuster or attorney in your state before "
            "making decisions about your insurance claim.",
            "The examples and scenarios described in this guide are drawn from real-world experience but have "
            "been generalized for educational purposes.",
            "No part of this guide may be reproduced, distributed, or transmitted in any form without the prior "
            "written permission of the author.",
            "© 2026 Leland Coontz. All Rights Reserved.",
        ):
            self.story.append(_p(t, BODY))
        self.story.append(PageBreak())

    def closing_page(self):
        self.story += [
            PageBreak(), Spacer(1, 90),
            _p('Need Help With Your Claim?', _bold('help', 22, spaceAfter=16)),
            _p("If you're dealing with an insurance company that isn't treating you fairly, you don't have to "
               "fight alone. A licensed public adjuster works for you — not the insurance company — to make sure "
               "you receive every dollar you're entitled to under your policy.", BODY),
            Spacer(1, 14),
            _p('Visit: insuranceclaimsinfo.com', _bold('visit', 14, spaceAfter=4)),
            _p('Free resources, guides, and expert help for policyholders', _style('g3', textColor=GRAY)),
            Spacer(1, 8),
            _p('Leland Coontz', _bold('lc', 12, spaceAfter=4)),
            _p('California Licensed Public Adjuster', _style('g4', textColor=GRAY)),
        ]

    # ---- content --------------------------------------------------------
    def chapter_title(self, text):
        self.chapter += 1
        self.story += [CondPageBreak(130), _p(f'Chapter {self.chapter}: {text}', CHAPTER)]

    def section_title(self, text):
        # A page-break check right after a chapter heading would separate the two.
        if getattr(self.story[-1], 'style', None) is not CHAPTER:
            self.story.append(CondPageBreak(80))
        self.story.append(_p(text, SECTION))

    def body_text(self, text):
        if text.startswith('[Date'):
            self._letter(text)
        elif '\nColumn A:' in text:
            intro, cols = text.split('\n\n', 1)
            self.story.append(_p(intro, _style('intro', keepWithNext=1)))
            rows = [line.split(': ', 1) for line in cols.split('\n')]
            self.story += [_grid(rows, [80, WIDTH - 80]), Spacer(1, 10)]
        elif text.startswith('Violation #') and ' | ' in text:
            head, rest = text.split(': ', 1)
            rows = [part.split(': ', 1) for part in rest.split(' | ')]
            block = [_p(head, BOX_HEAD), _grid(rows, [80, WIDTH - 80])]
            # Keep a heading that comes just before the sample on the same page.
            if getattr(self.story[-1], 'style', None) is SECTION:
                block.insert(0, self.story.pop())
            self.story += [KeepTogether(block), Spacer(1, 12)]
        else:
            for part in text.split('\n\n'):
                self.story.append(Paragraph(escape(part).replace('\n', '<br/>'), BODY))

    def _letter(self, text):
        t = self._letter_box(text, 10.5)
        if t.wrap(WIDTH, 10000)[1] > 600:  # long letter: smaller type keeps it on one page
            t = self._letter_box(text, 9.5)
        # Keep the letter on one page with the heading(s) above it when they fit.
        height = t.wrap(WIDTH, 10000)[1]
        heads = []
        while getattr(self.story[-1], 'style', None) in (SECTION, CHAPTER) or (
                isinstance(self.story[-1], CondPageBreak)):
            item = self.story.pop()
            if not isinstance(item, CondPageBreak):
                heads.insert(0, item)
        self.story.append(CondPageBreak(min(height + 45 * len(heads) + 15, 660)))
        self.story += heads
        self.story += [t, Spacer(1, 14)]

    def _letter_box(self, text, size):
        rows = []
        LETTER, LETTER_ITEM, LETTER_SUBJECT = (
            ParagraphStyle(x.name, parent=x, fontSize=size, leading=size + (4 if size > 10 else 3))
            for x in (globals()['LETTER'], globals()['LETTER_ITEM'], globals()['LETTER_SUBJECT']))
        for block in text.split('\n\n'):
            lines = block.split('\n')
            if len(lines) > 1 and re.match(r'(1\.|- )', lines[1]):
                rows.append(_p(lines[0], LETTER))
                rows += [_p(line, LETTER_ITEM) for line in lines[1:]]
                rows.append(Spacer(1, 1))
                continue
            subject = None
            if lines[0].startswith('Re:') and lines[-1].isupper():
                subject = lines.pop()
            if lines[0].startswith('Sincerely'):
                rows.append(Paragraph('Sincerely,<br/><br/><br/>' + escape(lines[1]), LETTER))
                continue
            rows.append(Paragraph('<br/>'.join(escape(x) for x in lines), LETTER))
            if subject:
                rows.append(_p(subject, LETTER_SUBJECT))
        t = Table([[r] for r in rows], colWidths=[WIDTH], splitByRow=1)
        t.setStyle(TableStyle([
            ('BOX', (0, 0), (-1, -1), 0.75, RULE),
            ('LEFTPADDING', (0, 0), (-1, -1), 16), ('RIGHTPADDING', (0, 0), (-1, -1), 16),
            ('TOPPADDING', (0, 0), (-1, -1), 0), ('BOTTOMPADDING', (0, 0), (-1, -1), 9),
            ('TOPPADDING', (0, 0), (-1, 0), 14), ('BOTTOMPADDING', (0, -1), (-1, -1), 14),
        ] + [('BOTTOMPADDING', (0, i), (-1, i), 3) for i, row in enumerate(rows)
             if getattr(row, 'style', None) is LETTER_ITEM]))
        return t

    def _list(self, items, **kw):
        self.story += [
            ListFlowable([ListItem(_p(i, ITEM)) for i in items], leftIndent=22,
                         bulletFontName='Helvetica', bulletFontSize=11, bulletColor=TEXT, **kw),
            Spacer(1, 8),
        ]

    def bullet_list(self, items):
        self._list(items, bulletType='bullet', start='•')

    def numbered_list(self, items):
        self._list(items, bulletType='1', bulletFormat='%s.')

    def callout_box(self, text, title='Key Point'):
        t = Table([[[_p(title, BOX_HEAD), _p(text, BOX)]]], colWidths=[WIDTH])
        t.setStyle(TableStyle([
            ('BACKGROUND', (0, 0), (-1, -1), PALE), ('LINEBEFORE', (0, 0), (0, -1), 3, NAVY),
            ('LEFTPADDING', (0, 0), (-1, -1), 14), ('RIGHTPADDING', (0, 0), (-1, -1), 12),
            ('TOPPADDING', (0, 0), (-1, -1), 9), ('BOTTOMPADDING', (0, 0), (-1, -1), 11),
        ]))
        self.story += [Spacer(1, 3), t, Spacer(1, 12)]

    # ---- output ---------------------------------------------------------
    def _footer(self, canvas, doc):
        canvas.setFont('Helvetica', 8)
        canvas.setFillColor(GRAY)
        canvas.drawString(MARGIN, 40, 'insuranceclaimsinfo.com')
        canvas.drawRightString(letter[0] - MARGIN, 40, f'Page {doc.page}')

    def output(self, path):
        doc = BaseDocTemplate(path, pagesize=letter, title=self.title, creator='InsuranceClaimsInfo.com',
                              author='Leland Coontz, California Licensed Public Adjuster')
        frame = Frame(MARGIN, 60, WIDTH, letter[1] - 60 - 60, leftPadding=0, rightPadding=0)
        doc.addPageTemplates(PageTemplate(frames=[frame], onPage=self._footer))
        doc.build(self.story)
        self.pages = doc.page

    def page_no(self):
        return self.pages
