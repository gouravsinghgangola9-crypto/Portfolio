"""Render editable vector design boards. This is a design, not the website."""
from pathlib import Path
from html import escape
import cairo
import gi

gi.require_version('Rsvg', '2.0')
from gi.repository import Rsvg

OUT = Path(__file__).parent
PAPER = '#F7F5EF'
INK = '#252D28'
MUTED = '#60675D'
RULE = '#D6D8CD'
ACCENT = '#9C472E'
WASH = '#ECEEE5'


class Board:
    def __init__(self, width, height):
        self.width, self.height = width, height
        self.parts = [f'<svg xmlns="http://www.w3.org/2000/svg" width="{width}" height="{height}" viewBox="0 0 {width} {height}">',
                      '<defs><marker id="arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse"><path d="M 0 0 L 10 5 L 0 10" fill="none" stroke="#60675D" stroke-width="1.5"/></marker></defs>']
        self.rect(0, 0, width, height, PAPER)

    def rect(self, x, y, w, h, fill='none', stroke=None, rx=0):
        self.parts.append(f'<rect x="{x}" y="{y}" width="{w}" height="{h}" fill="{fill}" rx="{rx}"' + (f' stroke="{stroke}"' if stroke else '') + '/>')

    def text(self, x, y, value, size=16, fill=INK, font='Noto Sans', weight=400, italic=False, spacing=None):
        extra = (' font-style="italic"' if italic else '') + (f' letter-spacing="{spacing}"' if spacing is not None else '')
        self.parts.append(f'<text x="{x}" y="{y}" font-family="{font}" font-size="{size}" font-weight="{weight}" fill="{fill}"{extra}>{escape(value)}</text>')

    def lines(self, x, y, values, size=16, line=27, **kwargs):
        for i, value in enumerate(values):
            self.text(x, y + i * line, value, size, **kwargs)

    def label(self, x, y, value, fill=MUTED, size=11):
        self.text(x, y, value, size, fill, 'JetBrains Mono', spacing=1.25)

    def line(self, x1, y1, x2, y2, stroke=RULE, arrow=False, dash=None):
        self.parts.append(f'<path d="M{x1} {y1} L{x2} {y2}" fill="none" stroke="{stroke}" stroke-width="1"' + (' marker-end="url(#arrow)"' if arrow else '') + (f' stroke-dasharray="{dash}"' if dash else '') + '/>')

    def path(self, d, stroke=MUTED, arrow=False):
        self.parts.append(f'<path d="{d}" fill="none" stroke="{stroke}" stroke-width="1"' + (' marker-end="url(#arrow)"' if arrow else '') + '/>')

    def dot(self, x, y, r=3, fill=ACCENT):
        self.parts.append(f'<circle cx="{x}" cy="{y}" r="{r}" fill="{fill}"/>')

    def button(self, x, y, w, label, primary=False):
        self.rect(x, y, w, 46, INK if primary else 'none', INK)
        self.text(x + 18, y + 29, label, 13, PAPER if primary else INK)

    def node(self, x, y, w, title, sub, h=62, accent=False):
        self.rect(x, y, w, h, PAPER, ACCENT if accent else '#ADB3A5', 2)
        self.text(x + 14, y + 25, title, 13, ACCENT if accent else INK, weight=500)
        self.text(x + 14, y + 44, sub, 10, MUTED, 'JetBrains Mono')

    def save(self, stem):
        svg = '\n'.join(self.parts + ['</svg>'])
        (OUT / f'{stem}.svg').write_text(svg)
        handle = Rsvg.Handle.new_from_data(svg.encode())
        surface = cairo.ImageSurface(cairo.FORMAT_ARGB32, self.width, self.height)
        context = cairo.Context(surface)
        viewport = Rsvg.Rectangle()
        viewport.x, viewport.y = 0, 0
        viewport.width, viewport.height = self.width, self.height
        handle.render_document(context, viewport)
        surface.write_to_png(str(OUT / f'{stem}.png'))


def nav(b, active='Work'):
    b.text(76, 52, 'Gourav Singh Gangola', 16, weight=500)
    b.label(76, 74, 'FULL-STACK DEVELOPER', size=9)
    for x, value in [(943, 'Work'), (1020, 'About'), (1101, 'Contact')]:
        b.text(x, 56, value, 13, INK if value == active else MUTED)
    b.text(1212, 56, 'Resume ↗', 13)
    b.dot(1353, 52, 7, INK)
    b.line(76, 104, 1364, 104)


def hero_diagram(b):
    x, y, w, h = 871, 180, 493, 359
    b.rect(x, y, w, h, WASH)
    b.label(x + 25, y + 30, 'A READING, END TO END', size=10)
    b.label(x + 25, y + 54, 'EQUIPSEE / SYSTEM OVERVIEW', size=8)
    b.node(896, 261, 130, 'Device', 'MQTT v5')
    b.node(1058, 261, 145, 'Alert engine', 'rules + cooldown', accent=True)
    b.line(1026, 292, 1058, 292, MUTED, True)
    b.path('M1203 292 L1286 292 L1286 353', arrow=True)
    b.node(1203, 357, 137, 'Live view', 'Socket.IO / SSE')
    b.node(1001, 357, 143, 'History', 'MongoDB')
    b.path('M1130 323 L1130 340 L1072 340 L1072 353', arrow=True)
    b.label(1220, 337, 'JWT / ORG', size=8)
    b.dot(916, 465, 3, '#596D46')
    b.label(929, 469, 'NORMAL', size=8)
    b.dot(1023, 465, 3, '#8B641F')
    b.label(1036, 469, 'WARNING', size=8)
    b.dot(1140, 465)
    b.label(1153, 469, 'CRITICAL', size=8)
    b.dot(1262, 465, 3, MUTED)
    b.label(1275, 469, 'OFFLINE', size=8)
    b.line(896, 490, 1339, 490)
    b.text(896, 514, 'One path. Live updates and historical context.', 11, MUTED)


def homepage():
    b = Board(1440, 2040)
    nav(b)
    b.label(76, 166, 'NODE.JS / REACT / TYPESCRIPT', fill=ACCENT)
    b.lines(72, 267, ['Full-stack thinking.'], size=72, font='Gelasio')
    b.text(72, 353, 'Backend depth.', 76, ACCENT, 'Gelasio', italic=True)
    b.lines(76, 409, ['I’m Gourav. I build real-time, multi-tenant backends',
                       'with Node.js, and interfaces with React.'], size=18, line=29)
    b.label(76, 489, 'YAMUNANAGAR, HARYANA, INDIA', size=10)
    b.button(76, 525, 172, 'Explore the work  ↓', True)
    b.button(260, 525, 148, 'Get in touch  ↗')
    b.text(76, 607, 'Currently: Backend Developer at eSoftware Solutions', 12, MUTED)
    hero_diagram(b)
    b.line(76, 654, 1364, 654)
    b.label(76, 688, 'FOCUS')
    b.text(222, 689, 'Real-time systems', 13)
    b.text(526, 689, 'Multi-tenant architecture', 13)
    b.text(935, 689, 'APIs, data & delivery', 13)
    b.line(76, 718, 1364, 718)

    b.label(76, 779, '01 / SELECTED WORK', fill=ACCENT)
    b.text(76, 836, 'The decisions behind the systems.', 38, font='Gelasio')
    b.text(76, 869, 'Work projects are described at design level; code is proprietary.', 12, MUTED)
    b.line(76, 903, 1364, 903)

    b.label(76, 943, '01', fill=ACCENT)
    b.label(166, 941, 'EQUIPSEE / LEAD CASE STUDY', size=10)
    b.text(165, 986, 'From device reading to live view.', 32, font='Gelasio')
    b.lines(166, 1021, ['An IoT telemetry pipeline with threshold alerts, tenant-scoped',
                        'live updates, and historical data.'], size=14, line=24, fill=MUTED)
    b.label(166, 1097, 'MQTT v5   ·   NESTJS   ·   SOCKET.IO   ·   MONGODB', size=9)
    b.text(166, 1142, 'Read the architecture  ↗', 13, ACCENT)
    b.rect(971, 928, 393, 213, WASH)
    for dx, title, sub in [(991, 'Ingest', 'MQTT'), (1117, 'Evaluate', 'rules'), (1243, 'Deliver', 'live')]:
        b.rect(dx, 991, 100, 55, PAPER, '#ADB3A5', 2)
        b.text(dx+11, 1012, title, 12)
        b.label(dx+11, 1032, sub, size=8)
    b.line(1091, 1018, 1117, 1018, MUTED, True)
    b.line(1217, 1018, 1243, 1018, MUTED, True)
    b.label(991, 956, 'MESSAGE PATH', size=9)
    b.text(991, 1119, 'Ingest → evaluate → deliver → store', 11, MUTED)
    b.line(76, 1178, 1364, 1178)

    rows = [
        ('02', 'SYNCTUBE / PERSONAL PROJECT', 'Playback, in sync.', 'Node server + Chromium extension', 'Details to confirm', 1221),
        ('03', 'EQUIPSEE / DATA', 'Caching without stale assumptions.', 'Redis · cache-aside · versioned invalidation', 'Read case study  ↗', 1349),
        ('04', 'EQUIPSEE / SECURITY', 'A session is a lifecycle.', 'JWT · refresh rotation · Redis · rate limiting', 'Read case study  ↗', 1477),
    ]
    for number, label, title, stack, action, y in rows:
        b.label(76, y, number, fill=ACCENT)
        b.label(166, y, label, size=9)
        b.text(166, y+37, title, 27, font='Gelasio')
        b.text(166, y+66, stack, 12, MUTED)
        b.text(1160, y+38, action, 12, MUTED if number == '02' else ACCENT)
        b.line(76, y+94, 1364, y+94)
    b.text(166, 1624, 'Explore all case studies  ↗', 13, ACCENT)

    b.label(76, 1714, '02 / ABOUT', fill=ACCENT)
    b.text(76, 1770, 'End to end,', 40, font='Gelasio')
    b.text(76, 1818, 'with intent.', 40, ACCENT, 'Gelasio', italic=True)
    b.lines(625, 1732, ['Backend Developer · eSoftware Solutions',
                       'May 2025 — Present'], size=16, line=29)
    b.lines(625, 1818, ['From data models and APIs to AWS infrastructure,',
                       'I own backend modules through production delivery.',
                       'React brings the interface into the same picture.'], size=15, line=27, fill=MUTED)
    b.line(76, 1944, 1364, 1944)
    b.text(76, 1985, 'Let’s talk about what you’re building.', 22, font='Gelasio')
    b.text(861, 1985, 'Email ↗', 13, ACCENT)
    b.text(980, 1985, 'LinkedIn ↗', 13)
    b.text(1130, 1985, 'Resume ↗', 13)
    b.label(1270, 1985, 'GSG / 2026', size=9)
    b.save('homepage-desktop')


def case_study():
    b = Board(1440, 1860)
    nav(b)
    b.label(76, 164, '← ALL WORK', size=10)
    b.label(76, 235, '01 / EQUIPSEE / REAL-TIME SYSTEMS', fill=ACCENT)
    b.lines(73, 321, ['From device reading', 'to live view.'], size=64, line=77, font='Gelasio')
    b.lines(76, 454, ['A tenant-scoped telemetry pipeline that evaluates readings,',
                       'streams live health states, and preserves the history.'], size=18, line=29, fill=MUTED)
    b.label(1042, 273, 'MY ROLE', size=9)
    b.lines(1042, 304, ['Backend design', 'and implementation'], size=14, line=23)
    b.label(1042, 379, 'STACK', size=9)
    b.lines(1042, 410, ['NestJS · MQTT v5', 'Socket.IO · MongoDB'], size=14, line=23)
    b.line(76, 529, 1364, 529)
    b.label(76, 577, 'THE PROBLEM', fill=ACCENT)
    b.lines(412, 577, ['A reading needs context before it becomes useful: which device sent it,',
                        'which organisation can see it, and whether it needs attention.',
                        'The same event must support both a live view and a historical chart.'], size=17, line=29)

    b.rect(76, 713, 1288, 412, WASH)
    b.label(108, 750, '01.1 / ARCHITECTURE', size=10)
    b.label(108, 779, 'DESIGN-LEVEL VIEW · NO PROPRIETARY SOURCE', size=8)
    for x, title, sub, width in [(109, 'Device simulator', '1 MQTT client / device', 198), (367, 'MQTT broker', 'telemetry + status', 182), (609, 'Alert engine', 'rules + cooldown', 184)]:
        b.node(x, 852, width, title, sub, 72, accent=x==609)
    b.line(307, 887, 367, 887, MUTED, True)
    b.line(549, 887, 609, 887, MUTED, True)
    b.label(318, 837, 'MQTT v5', size=8)
    b.node(959, 819, 200, 'Authenticated stream', 'Socket.IO / SSE', 72)
    b.node(959, 963, 200, 'Historical readings', 'MongoDB', 72)
    b.path('M793 887 L858 887 L858 854 L954 854', arrow=True)
    b.path('M701 924 L701 998 L954 998', arrow=True)
    b.line(1159, 854, 1211, 854, MUTED, True)
    b.text(1226, 858, 'UI', 15)
    b.label(895, 801, 'JWT + ORG-SCOPED ACCESS', size=8)
    b.text(109, 983, 'Batched startup', 13)
    b.text(109, 1008, '20 clients / 500 ms', 11, MUTED, 'JetBrains Mono')
    b.line(109, 1059, 1332, 1059)
    b.text(109, 1091, 'NORMAL / WARNING / CRITICAL / OFFLINE', 11, ACCENT, 'JetBrains Mono')
    b.text(805, 1091, 'Message-path motion on hover only in final build.', 11, MUTED)

    b.label(76, 1200, 'KEY DECISIONS', fill=ACCENT)
    decisions = [
        (412, 1200, '01', 'Separate status from telemetry.', ['Retained status and Last Will describe availability.', 'Different QoS choices serve different message needs.']),
        (915, 1200, '02', 'Start devices in batches.', ['20 clients every 500 ms spreads connection startup.', 'The trade-off is a deliberately slower initial ramp.']),
        (412, 1375, '03', 'Keep the stream tenant-scoped.', ['JWT handshakes and org-scoped topics constrain access.', 'Rate limits and session re-checks guard the live channel.']),
        (915, 1375, '04', 'Cooldowns reduce repeat alerts.', ['A five-minute cooldown suppresses repeated triggers.', 'In-memory state is a limit I would address next.']),
    ]
    for x, y, n, title, copy in decisions:
        b.label(x, y, n, size=10)
        b.line(x, y+17, x+449, y+17)
        b.text(x, y+51, title, 19, font='Gelasio')
        b.lines(x, y+82, copy, size=12, line=23, fill=MUTED)
    b.line(76, 1543, 1364, 1543)
    b.label(76, 1597, 'WHAT I’D IMPROVE', fill=ACCENT)
    b.lines(412, 1597, ['Broker-side ACLs for isolation at the protocol layer.',
                         'Redis-backed alert cooldowns across application instances.',
                         'k6 load tests to measure behavior under sustained traffic.'], size=17, line=35)
    b.line(76, 1759, 1364, 1759)
    b.text(76, 1804, 'Next / SyncTube', 24, font='Gelasio')
    b.text(1008, 1804, 'Personal project · details to confirm', 12, MUTED)
    b.save('case-study-desktop')


def mobile():
    b = Board(390, 1840)
    b.text(24, 39, 'Gourav Singh Gangola', 14, weight=500)
    b.text(313, 39, 'Menu', 12)
    b.line(24, 66, 366, 66)
    b.label(24, 109, 'FULL-STACK DEVELOPER', fill=ACCENT, size=9)
    b.lines(22, 170, ['Full-stack', 'thinking.'], size=49, line=54, font='Gelasio')
    b.text(22, 285, 'Backend depth.', 43, ACCENT, 'Gelasio', italic=True)
    b.lines(24, 333, ['I’m Gourav. I build real-time,', 'multi-tenant backends with Node.js,', 'and interfaces with React.'], size=15, line=25)
    b.label(24, 430, 'YAMUNANAGAR, HARYANA, INDIA', size=8)
    b.button(24, 457, 172, 'Explore the work  ↓', True)
    b.text(216, 486, 'Contact ↗', 13)
    b.lines(24, 538, ['Currently: Backend Developer', 'at eSoftware Solutions'], size=11, line=19, fill=MUTED)
    b.rect(24, 592, 342, 330, WASH)
    b.label(43, 621, 'A READING, END TO END', size=9)
    b.node(43, 650, 126, 'Device', 'MQTT v5')
    b.node(43, 754, 126, 'Alert engine', 'rules + cooldown', accent=True)
    b.line(106, 712, 106, 754, MUTED, True)
    b.node(202, 754, 143, 'Live view', 'Socket.IO / SSE')
    b.line(169, 785, 202, 785, MUTED, True)
    b.path('M106 816 L106 855 L202 855', arrow=True)
    b.text(214, 860, 'MongoDB history', 11, MUTED)
    b.label(43, 902, 'EQUIPSEE / SYSTEM OVERVIEW', size=8)
    b.label(24, 978, '01 / SELECTED WORK', fill=ACCENT, size=10)
    b.lines(24, 1024, ['The decisions behind', 'the systems.'], size=29, line=37, font='Gelasio')
    b.lines(24, 1100, ['Work projects are described at design', 'level; code is proprietary.'], size=11, line=19, fill=MUTED)
    b.line(24, 1150, 366, 1150)
    b.label(24, 1183, '01 / EQUIPSEE / LEAD CASE STUDY', size=8)
    b.lines(24, 1226, ['From device reading', 'to live view.'], size=29, line=36, font='Gelasio')
    b.lines(24, 1312, ['Threshold alerts, tenant-scoped updates,', 'and historical data.'], size=13, line=22, fill=MUTED)
    b.label(24, 1383, 'MQTT · NESTJS · SOCKET.IO · MONGODB', size=8)
    b.text(24, 1422, 'Read the architecture ↗', 13, ACCENT)
    b.line(24, 1452, 366, 1452)
    b.label(24, 1486, '02 / SYNCTUBE / PERSONAL', size=8)
    b.text(24, 1529, 'Playback, in sync.', 28, font='Gelasio')
    b.text(24, 1564, 'Node server + Chromium extension', 12, MUTED)
    b.text(24, 1596, 'Details to confirm', 11, MUTED)
    b.line(24, 1631, 366, 1631)
    b.label(24, 1664, '03 / EQUIPSEE / DATA', size=8)
    b.lines(24, 1705, ['Caching without', 'stale assumptions.'], size=28, line=35, font='Gelasio')
    b.text(24, 1776, 'Redis · cache-aside · versioned invalidation', 11, MUTED)
    b.text(24, 1810, 'Read case study ↗', 13, ACCENT)
    b.save('homepage-mobile')


if __name__ == '__main__':
    homepage()
    case_study()
    mobile()
    print('Rendered three editable SVG design boards and PNG previews.')
