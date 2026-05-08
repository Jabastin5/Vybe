# Vybe Component Color Tokens — Prompt Reference
Use this as a prompt in any Vybe app to match the exact color style across Light and Dark themes.

---

## BUTTON

### Primary Button
| State | Light BG | Light Text | Light Border | Dark BG | Dark Text | Dark Border |
|-------|----------|------------|--------------|---------|-----------|-------------|
| Default | #1C75BC | #FFFFFF | — | #3A8FD0 | #FFFFFF | — |
| Hover | #155A8F | #FFFFFF | — | #1C75BC | #FFFFFF | — |
| Active / Pressed | #0F3E66 | #FFFFFF | — | #155A8F | #FFFFFF | — |
| Focus | #1C75BC | #FFFFFF | ring: rgba(28,117,188,0.3) | #3A8FD0 | #FFFFFF | ring: rgba(58,143,208,0.3) |
| Disabled | #D8E2EE | #A3A3A3 | — | #2A2A2A | #525252 | — |

### Secondary Button (Outline)
| State | Light BG | Light Text | Light Border | Dark BG | Dark Text | Dark Border |
|-------|----------|------------|--------------|---------|-----------|-------------|
| Default | transparent | #1C75BC | #1C75BC | transparent | #3A8FD0 | #3A8FD0 |
| Hover | #EDF5FB | #1C75BC | #1C75BC | rgba(58,143,208,0.1) | #3A8FD0 | #3A8FD0 |
| Active / Pressed | #D6EAF7 | #155A8F | #155A8F | rgba(58,143,208,0.2) | #1C75BC | #1C75BC |
| Focus | transparent | #1C75BC | ring: rgba(28,117,188,0.35) | transparent | #3A8FD0 | ring: rgba(58,143,208,0.35) |
| Disabled | transparent | #A3A3A3 | #D8E2EE | transparent | #525252 | rgba(255,255,255,0.1) |

### Ghost Button
| State | Light BG | Light Text | Dark BG | Dark Text |
|-------|----------|------------|---------|-----------|
| Default | transparent | #1C75BC | transparent | #3A8FD0 |
| Hover | #EDF5FB | #1C75BC | rgba(58,143,208,0.1) | #3A8FD0 |
| Active / Pressed | #D6EAF7 | #155A8F | rgba(58,143,208,0.2) | #1C75BC |
| Disabled | transparent | #A3A3A3 | transparent | #333333 |

### Destructive Button
| State | Light BG | Light Text | Dark BG | Dark Text |
|-------|----------|------------|---------|-----------|
| Default | #EF4444 | #FFFFFF | #EF4444 | #FFFFFF |
| Hover | #B91C1C | #FFFFFF | #B91C1C | #FFFFFF |
| Active / Pressed | #991B1B | #FFFFFF | #991B1B | #FFFFFF |
| Disabled | #FEE2E2 | #A3A3A3 | rgba(239,68,68,0.15) | #525252 |

### Teal (Accent) Button
| State | Light BG | Light Text | Dark BG | Dark Text |
|-------|----------|------------|---------|-----------|
| Default | #00B6BD | #FFFFFF | #26C7CD | #FFFFFF |
| Hover | #008E93 | #FFFFFF | #00B6BD | #FFFFFF |
| Active / Pressed | #00686C | #FFFFFF | #008E93 | #FFFFFF |
| Disabled | #D2F5F7 | #A3A3A3 | rgba(0,182,189,0.15) | #525252 |

---

## SIDEBAR NAVIGATION

### Container
| | Light | Dark |
|---|-------|------|
| Background | #0F3E66 | #161616 |
| Foreground / text | #B9DBF0 | #A0A0A0 |

### Nav Item
| State | Light BG | Light Text | Dark BG | Dark Text |
|-------|----------|------------|---------|-----------|
| Default | transparent | #B9DBF0 | transparent | #A0A0A0 |
| Hover | rgba(255,255,255,0.08) | #FFFFFF | rgba(255,255,255,0.06) | #F2F2F2 |
| Active / Selected | #1C75BC | #FFFFFF | rgba(58,143,208,0.15) | #3A8FD0 |
| Active left-border | — | — | — | #3A8FD0 (border-left) |
| Focus | rgba(255,255,255,0.08) | #FFFFFF | rgba(255,255,255,0.06) | #F2F2F2 |

### Supporting Elements
| Element | Light | Dark |
|---------|-------|------|
| Section label text | #5FA6DA | #525252 |
| Divider / separator | rgba(255,255,255,0.1) | rgba(255,255,255,0.07) |
| Focus ring (nav item) | rgba(255,255,255,0.3) | #3A8FD0 |

---

## INPUT / FORM FIELD

### Text Input
| State | Light BG | Light Text | Light Border | Dark BG | Dark Text | Dark Border |
|-------|----------|------------|--------------|---------|-----------|-------------|
| Default | #FFFFFF | #0F0F0F | #D8E2EE | #252525 | #F2F2F2 | rgba(255,255,255,0.1) |
| Hover | #FFFFFF | #0F0F0F | #A3A3A3 | #252525 | #F2F2F2 | rgba(255,255,255,0.2) |
| Focus | #FFFFFF | #0F0F0F | #1C75BC | #252525 | #F2F2F2 | #3A8FD0 |
| Focus ring | rgba(28,117,188,0.2) | — | — | rgba(58,143,208,0.2) | — | — |
| Placeholder | — | #A3A3A3 | — | — | #525252 | — |
| Error | #FFFFFF | #0F0F0F | #EF4444 | #252525 | #F2F2F2 | #EF4444 |
| Success | #FFFFFF | #0F0F0F | #22C55E | #252525 | #F2F2F2 | #22C55E |
| Disabled | #EEF3F8 | #A3A3A3 | #D8E2EE | #2A2A2A | #525252 | rgba(255,255,255,0.07) |

### Label & Helper Text
| Element | Light Text | Dark Text |
|---------|------------|-----------|
| Label | #333333 | #F2F2F2 |
| Required asterisk | #EF4444 | #EF4444 |
| Helper text | #525252 | #A0A0A0 |
| Error message | #B91C1C | #EF4444 |

---

## CARD

### Default Card
| State | Light BG | Light Text | Light Border | Dark BG | Dark Text | Dark Border |
|-------|----------|------------|--------------|---------|-----------|-------------|
| Default | #FFFFFF | #0F0F0F | #D8E2EE | #1E1E1E | #F2F2F2 | rgba(255,255,255,0.1) |
| Hover | #FFFFFF | #0F0F0F | #A3A3A3 | #1E1E1E | #F2F2F2 | rgba(255,255,255,0.2) |
| Selected | #EDF5FB | #0F0F0F | #1C75BC | rgba(58,143,208,0.08) | #F2F2F2 | #3A8FD0 |
| Disabled | #F4F7FA | #A3A3A3 | #D8E2EE | #1A1A1A | #525252 | rgba(255,255,255,0.06) |

### Muted Card
| | Light | Dark |
|---|-------|------|
| Background | #EEF3F8 | #2A2A2A |
| Text | #333333 | #A0A0A0 |
| Border | #D8E2EE | rgba(255,255,255,0.08) |

### Page Surfaces
| Surface | Light | Dark |
|---------|-------|------|
| Page background | #F4F7FA | #121212 |
| Card surface | #FFFFFF | #1E1E1E |
| Muted surface | #EEF3F8 | #2A2A2A |

---

## BADGE / TAG / CHIP

All badges: no border, border-radius 999px (pill) or 8px (chip)

| Variant | Light BG | Light Text | Dark BG | Dark Text |
|---------|----------|------------|---------|-----------|
| Info / Primary | #EDF5FB | #1C75BC | rgba(28,117,188,0.2) | #5FA6DA |
| Teal / Secondary | #ECFBFC | #00B6BD | rgba(0,182,189,0.15) | #4DD6DA |
| Success | #DCFCE7 | #15803D | rgba(34,197,94,0.15) | #22C55E |
| Warning | #FEF3C7 | #B45309 | rgba(245,158,11,0.15) | #F59E0B |
| Error | #FEE2E2 | #B91C1C | rgba(239,68,68,0.15) | #EF4444 |
| Neutral | #EEF3F8 | #525252 | #2A2A2A | #A0A0A0 |

---

## TABLE

### Header Row
| | Light BG | Light Text | Light Border | Dark BG | Dark Text | Dark Border |
|---|----------|------------|--------------|---------|-----------|-------------|
| Default | #EEF3F8 | #333333 | #D8E2EE | #2A2A2A | #F2F2F2 | rgba(255,255,255,0.1) |

### Body Rows
| State | Light BG | Light Text | Light Border | Dark BG | Dark Text | Dark Border |
|-------|----------|------------|--------------|---------|-----------|-------------|
| Default | #FFFFFF | #333333 | #D8E2EE | #1E1E1E | #F2F2F2 | rgba(255,255,255,0.07) |
| Hover | #F4F7FA | #333333 | #D8E2EE | #252525 | #F2F2F2 | rgba(255,255,255,0.07) |
| Selected | #EDF5FB | #1C75BC | #D8E2EE | rgba(58,143,208,0.1) | #3A8FD0 | rgba(255,255,255,0.07) |
| Zebra stripe | #F4F7FA | #333333 | #D8E2EE | #222222 | #F2F2F2 | rgba(255,255,255,0.07) |

---

## ALERT / TOAST

Border is used as a left-accent border (border-left: 3px solid)

| Variant | Light BG | Light Text | Light Left-Border | Dark BG | Dark Text | Dark Left-Border |
|---------|----------|------------|-------------------|---------|-----------|-----------------|
| Info | #EDF5FB | #0F3E66 | #1C75BC | rgba(28,117,188,0.12) | #5FA6DA | #3A8FD0 |
| Success | #DCFCE7 | #15803D | #22C55E | rgba(34,197,94,0.12) | #22C55E | #22C55E |
| Warning | #FEF3C7 | #B45309 | #F59E0B | rgba(245,158,11,0.12) | #F59E0B | #F59E0B |
| Error | #FEE2E2 | #B91C1C | #EF4444 | rgba(239,68,68,0.12) | #EF4444 | #EF4444 |

---

## TOGGLE / SWITCH

Note: "BG" = track background, "Text" = thumb color

| State | Light Track | Light Thumb | Dark Track | Dark Thumb |
|-------|-------------|-------------|------------|------------|
| Off – default | #D8E2EE | #FFFFFF | rgba(255,255,255,0.1) | #A0A0A0 |
| Off – hover | #A3A3A3 | #FFFFFF | rgba(255,255,255,0.18) | #F2F2F2 |
| On – default | #1C75BC | #FFFFFF | #3A8FD0 | #FFFFFF |
| On – hover | #155A8F | #FFFFFF | #1C75BC | #FFFFFF |
| On – active | #0F3E66 | #FFFFFF | #155A8F | #FFFFFF |
| Disabled off | #EEF3F8 | #D8E2EE | rgba(255,255,255,0.05) | #333333 |
| Disabled on | #B9DBF0 | #FFFFFF | rgba(58,143,208,0.2) | #525252 |

---

## CHECKBOX / RADIO

| State | Light BG | Light Check | Light Border | Dark BG | Dark Check | Dark Border |
|-------|----------|-------------|--------------|---------|------------|-------------|
| Default | #FFFFFF | — | #D8E2EE | #252525 | — | rgba(255,255,255,0.2) |
| Hover | #F4F7FA | — | #1C75BC | #2A2A2A | — | #3A8FD0 |
| Checked | #1C75BC | #FFFFFF | #1C75BC | #3A8FD0 | #FFFFFF | #3A8FD0 |
| Indeterminate | #1C75BC | #FFFFFF | #1C75BC | #3A8FD0 | #FFFFFF | #3A8FD0 |
| Disabled | #EEF3F8 | — | #D8E2EE | #2A2A2A | — | rgba(255,255,255,0.1) |

---

## LINK

| State | Light Text | Dark Text |
|-------|------------|-----------|
| Default | #1C75BC | #3A8FD0 |
| Hover | #155A8F | #5FA6DA |
| Active | #0F3E66 | #1C75BC |
| Visited | #0F3E66 | #8FC3E6 |
| Disabled | #A3A3A3 | #525252 |

---

## TABS

### Tab Item (bottom-border active indicator)
| State | Light Text | Light Border (bottom) | Dark Text | Dark Border (bottom) |
|-------|------------|----------------------|-----------|---------------------|
| Default | #525252 | transparent | #A0A0A0 | transparent |
| Hover | #1C75BC | #8FC3E6 | #3A8FD0 | rgba(58,143,208,0.4) |
| Active | #1C75BC | #1C75BC | #3A8FD0 | #3A8FD0 |
| Disabled | #A3A3A3 | transparent | #333333 | transparent |

### Tab Bar
| | Light | Dark |
|---|-------|------|
| Background | #FFFFFF | transparent |
| Bottom border | #D8E2EE | rgba(255,255,255,0.1) |

---

## MODAL / DIALOG

| Layer | Light BG | Light Text | Light Border | Dark BG | Dark Text | Dark Border |
|-------|----------|------------|--------------|---------|-----------|-------------|
| Backdrop | rgba(0,0,0,0.4) | — | — | rgba(0,0,0,0.6) | — | — |
| Container | #FFFFFF | #0F0F0F | #D8E2EE | #1E1E1E | #F2F2F2 | rgba(255,255,255,0.1) |
| Header | #FFFFFF | #0F0F0F | #D8E2EE (bottom) | #1E1E1E | #F2F2F2 | rgba(255,255,255,0.08) |
| Body | #FFFFFF | #525252 | — | #1E1E1E | #A0A0A0 | — |
| Footer | #FFFFFF | — | #D8E2EE (top) | #1E1E1E | — | rgba(255,255,255,0.08) |

---

## TOOLTIP

| | Light | Dark |
|---|-------|------|
| Background | #333333 | #F2F2F2 |
| Text | #FFFFFF | #1A1A1A |
| Border | — | — |

---

## AVATAR

### Initials
| Variant | Light BG | Light Text | Light Ring | Dark BG | Dark Text | Dark Ring |
|---------|----------|------------|------------|---------|-----------|-----------|
| Primary | #EDF5FB | #1C75BC | #D8E2EE | rgba(58,143,208,0.2) | #3A8FD0 | rgba(255,255,255,0.1) |
| Teal | #ECFBFC | #00B6BD | #D2F5F7 | rgba(0,182,189,0.2) | #4DD6DA | rgba(255,255,255,0.1) |
| Neutral | #EEF3F8 | #525252 | #D8E2EE | #2A2A2A | #A0A0A0 | rgba(255,255,255,0.1) |

### Stacked Avatar Ring
| | Light | Dark |
|---|-------|------|
| Inner ring (border) | #FFFFFF | #1E1E1E |
| Outer ring | #D8E2EE | rgba(255,255,255,0.1) |

---

## GLOBAL DESIGN RULES (include in every prompt)

```
Font: Satoshi — weights 400 (body) and 500 (labels/headings) ONLY. Never bold or semibold.
Border radius: 8px for inputs/buttons/badges · 12px for cards/modals · 999px for pills/avatars
Borders: always #D8E2EE in light mode · rgba(255,255,255,0.10) in dark mode
Flat design: no gradients, no drop shadows on surfaces
Primary interactive color: #1C75BC (light) / #3A8FD0 (dark)
Sidebar is always darkest: #0F3E66 (light) / #161616 (dark)
Secondary accent (teal): #00B6BD — for secondary actions only
Success/warning/error: status indicators only, never brand elements
Spacing grid: 4 · 8 · 12 · 16 · 20 · 24 · 32 · 40 · 48 px
```
