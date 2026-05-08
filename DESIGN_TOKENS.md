# Vybe HNI Design Tokens

Complete design system tokens extracted from the HNI application for use in the admin portal.

## Color Tokens

### Light Mode (Default)

#### Primary Colors
- `--primary`: #030213 (Deep navy/black)
- `--primary-foreground`: #ffffff (White text on primary)

#### Secondary Colors
- `--secondary`: oklch(0.95 0.0058 264.53) (Light purple)
- `--secondary-foreground`: #030213 (Dark text on secondary)

#### Background & Surface Colors
- `--background`: #ffffff (White background)
- `--foreground`: oklch(0.145 0 0) (Dark text)
- `--card`: #ffffff (Card background)
- `--card-foreground`: oklch(0.145 0 0) (Card text)
- `--popover`: oklch(1 0 0) (White popover)
- `--popover-foreground`: oklch(0.145 0 0) (Popover text)

#### Semantic Colors
- `--accent`: #e9ebef (Light gray accent)
- `--accent-foreground`: #030213 (Dark text on accent)
- `--destructive`: #d4183d (Red for errors/destructive actions)
- `--destructive-foreground`: #ffffff (White text on destructive)
- `--muted`: #ececf0 (Muted gray)
- `--muted-foreground`: #717182 (Gray text)

#### UI Elements
- `--border`: rgba(0, 0, 0, 0.1) (Border color, 10% black)
- `--input`: transparent (Input background)
- `--input-background`: #f3f3f5 (Light gray input)
- `--switch-background`: #cbced4 (Switch/toggle gray)
- `--ring`: oklch(0.708 0 0) (Focus ring color)

### Dark Mode

#### Primary Colors
- `--primary`: oklch(0.985 0 0) (Near white)
- `--primary-foreground`: oklch(0.205 0 0) (Dark text on primary)

#### Secondary Colors
- `--secondary`: oklch(0.269 0 0) (Dark gray)
- `--secondary-foreground`: oklch(0.985 0 0) (Light text)

#### Background & Surface Colors
- `--background`: oklch(0.145 0 0) (Dark background)
- `--foreground`: oklch(0.985 0 0) (Light text)
- `--card`: oklch(0.145 0 0) (Dark card)
- `--card-foreground`: oklch(0.985 0 0) (Light card text)
- `--popover`: oklch(0.145 0 0) (Dark popover)
- `--popover-foreground`: oklch(0.985 0 0) (Light text)

#### Semantic Colors
- `--accent`: oklch(0.269 0 0) (Dark gray accent)
- `--accent-foreground`: oklch(0.985 0 0) (Light text)
- `--destructive`: oklch(0.396 0.141 25.723) (Dark red)
- `--destructive-foreground`: oklch(0.637 0.237 25.331) (Light red)
- `--muted`: oklch(0.269 0 0) (Dark gray)
- `--muted-foreground`: oklch(0.708 0 0) (Medium gray text)

#### UI Elements
- `--border`: oklch(0.269 0 0) (Dark border)
- `--input`: oklch(0.269 0 0) (Dark input)
- `--ring`: oklch(0.439 0 0) (Dark focus ring)

### Sidebar Colors

#### Light Mode
- `--sidebar`: oklch(0.985 0 0) (Near white)
- `--sidebar-foreground`: oklch(0.145 0 0) (Dark text)
- `--sidebar-primary`: #030213 (Primary color in sidebar)
- `--sidebar-primary-foreground`: oklch(0.985 0 0) (Light text on primary)
- `--sidebar-accent`: oklch(0.97 0 0) (Light accent)
- `--sidebar-accent-foreground`: oklch(0.205 0 0) (Dark text)
- `--sidebar-border`: oklch(0.922 0 0) (Light border)
- `--sidebar-ring`: oklch(0.708 0 0) (Focus ring)

#### Dark Mode
- `--sidebar`: oklch(0.205 0 0) (Very dark)
- `--sidebar-foreground`: oklch(0.985 0 0) (Light text)
- `--sidebar-primary`: oklch(0.488 0.243 264.376) (Purple/blue primary)
- `--sidebar-primary-foreground`: oklch(0.985 0 0) (Light text)
- `--sidebar-accent`: oklch(0.269 0 0) (Dark gray)
- `--sidebar-accent-foreground`: oklch(0.985 0 0) (Light text)
- `--sidebar-border`: oklch(0.269 0 0) (Dark border)
- `--sidebar-ring`: oklch(0.439 0 0) (Dark focus ring)

### Chart Colors (Data Visualization)

#### Light Mode
- `--chart-1`: oklch(0.646 0.222 41.116) (Orange)
- `--chart-2`: oklch(0.6 0.118 184.704) (Blue)
- `--chart-3`: oklch(0.398 0.07 227.392) (Dark blue)
- `--chart-4`: oklch(0.828 0.189 84.429) (Yellow)
- `--chart-5`: oklch(0.769 0.188 70.08) (Green)

#### Dark Mode
- `--chart-1`: oklch(0.488 0.243 264.376) (Purple)
- `--chart-2`: oklch(0.696 0.17 162.48) (Cyan)
- `--chart-3`: oklch(0.769 0.188 70.08) (Green)
- `--chart-4`: oklch(0.627 0.265 303.9) (Magenta)
- `--chart-5`: oklch(0.645 0.246 16.439) (Red)

---

## Typography System

### Font Weight
- `--font-weight-normal`: 400
- `--font-weight-medium`: 500

### Responsive Heading Sizes (H1)
| Device | Font Size | Line Height |
|--------|-----------|-------------|
| Mobile | 1.5rem (24px) | 2rem (32px) |
| Tablet | 1.75rem (28px) | 2.25rem (36px) |
| Desktop | 2rem (32px) | 2.5rem (40px) |

### Responsive Heading Sizes (H2)
| Device | Font Size | Line Height |
|--------|-----------|-------------|
| Mobile | 1.25rem (20px) | 1.75rem (28px) |
| Tablet | 1.375rem (22px) | 1.875rem (30px) |
| Desktop | 1.5rem (24px) | 2rem (32px) |

### Responsive Heading Sizes (H3)
| Device | Font Size | Line Height |
|--------|-----------|-------------|
| Mobile | 1.125rem (18px) | 1.5rem (24px) |
| Tablet | 1.125rem (18px) | 1.625rem (26px) |
| Desktop | 1.25rem (20px) | 1.75rem (28px) |

### Body Text
| Device | Font Size | Line Height |
|--------|-----------|-------------|
| Mobile | 1rem (16px) | 1.5rem (24px) |
| Tablet | 1.0625rem (17px) | 1.5rem (24px) |
| Desktop | 1.125rem (18px) | 1.625rem (26px) |

### Small Text
- Font Size: 0.875rem (14px)
- Line Height: 1.25rem (20px)
- All devices use same size

### Caption Text
- Font Size: 0.75rem (12px)
- Line Height: 1rem (16px)
- All devices use same size

---

## Spacing System (8pt Grid)

All spacing values follow an 8pt grid system for consistency:

- `--space-1`: 0.25rem (4px)
- `--space-2`: 0.5rem (8px)
- `--space-3`: 0.75rem (12px)
- `--space-4`: 1rem (16px)
- `--space-5`: 1.25rem (20px)
- `--space-6`: 1.5rem (24px)
- `--space-8`: 2rem (32px)
- `--space-10`: 2.5rem (40px)
- `--space-12`: 3rem (48px)

---

## Component-Specific Sizing

### Button Heights
- Mobile: `--button-height-mobile`: 3rem (48px)
- Desktop: `--button-height-desktop`: 3.25rem (52px)

### Input Height
- `--input-height`: 3rem (48px)

### Icon Sizes
- Mobile: `--icon-size-mobile`: 1.25rem (20px)
- Desktop: `--icon-size-desktop`: 1.5rem (24px)

---

## Container & Padding

### Responsive Container Padding
| Device | Padding |
|--------|---------|
| Mobile | 1rem (16px) |
| Tablet | 1.5rem (24px) |
| Desktop | 2rem (32px) |

### Responsive Card Padding
| Device | Padding |
|--------|---------|
| Mobile | 1rem (16px) |
| Tablet | 1.25rem (20px) |
| Desktop | 1.5rem (24px) |

### Section Spacing
| Device | Margin Bottom |
|--------|---------------|
| Mobile | 1.5rem (24px) |
| Tablet | 2rem (32px) |
| Desktop | 2.5rem (40px) |

---

## Border Radius

### Main Radius Token
- `--radius`: 0.625rem (10px)

### Radius Variants (calculated from main radius)
- `--radius-sm`: calc(var(--radius) - 4px) = 6px
- `--radius-md`: calc(var(--radius) - 2px) = 8px
- `--radius-lg`: var(--radius) = 10px
- `--radius-xl`: calc(var(--radius) + 4px) = 14px

### Component Specific
- `--radius-card`: 0.75rem (12px)
- `--radius-button`: 0.75rem (12px)

---

## Responsive Breakpoints

The design system uses Tailwind-standard breakpoints:

- Mobile: 0px - 767px
- Tablet: 768px and up
- Desktop: 1200px and up

---

## Implementation Notes

### Using in CSS
```css
/* Light mode (default) */
.element {
  background-color: var(--background);
  color: var(--foreground);
  padding: var(--space-4);
  border-radius: var(--radius-md);
  border: 1px solid var(--border);
}

/* Dark mode */
.dark .element {
  /* Dark mode colors automatically apply */
  background-color: var(--background);
  color: var(--foreground);
}
```

### Using in Tailwind CSS
These tokens are integrated into Tailwind via the `@theme inline` block:

```css
@theme inline {
  --color-background: var(--background);
  --color-primary: var(--primary);
  /* ... and all other color tokens */
}
```

You can use Tailwind utilities like:
- `bg-primary`, `text-primary`, `border-primary`
- `text-h1`, `text-h2`, `text-body`, `text-small`
- All standard Tailwind color utilities with these custom colors

### Color Space: OKLCH
Many colors use the OKLCH color space instead of hex values. OKLCH provides:
- Better perceptual uniformity
- More accessible color contrast
- Better dark mode support

If your admin portal uses a different color space, convert OKLCH values using tools like:
- [OKLCH Color Converter](https://oklch.com/)
- CSS native support (modern browsers)

---

## Recommended Usage in Admin Portal

1. **Copy all CSS custom properties** to your admin portal's main theme file
2. **Maintain the same structure** (light mode root, dark mode with `.dark` class)
3. **Use the color and spacing tokens** throughout components for consistency
4. **Apply responsive typography classes** (`.text-h1`, `.text-body`, etc.) for consistent text sizing
5. **Use chart colors** for any data visualization components

This approach ensures visual consistency between HNI and the admin portal while maintaining a single source of truth for design decisions.
