# Agent instructions

## Creating UI components

- **Stack**: Tailwind, `tailwind-merge`, `tailwind-variants`. Use existing Tailwind classes for colors, spacing, etc.; avoid custom CSS variables for those.
- **API**: Extend the underlying element's native props in TypeScript. Use **named exports** only.
- **Composability**: Prefer composition (slots, children, subcomponents) over extra props that change behaviour. Same idea as Shadcn/Chakra.
- **Styling**: Use `cn()` from `@/lib/utils` to merge class names. Define variants with `tv()` from `tailwind-variants`; export both the component and its `*Variants` for reuse.
- **Visual consistency**: Buttons and similar controls use squared corners (`rounded-none`), `font-mono` (JetBrains Mono). CLI-style labels: lowercase, optional leading `$` for a terminal feel.
- **Docs**: Add a section and examples for each new component on the `/components` route so the design system stays documented.
