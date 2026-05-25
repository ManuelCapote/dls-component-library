## Setup

```bash
npm install
npm run dev        # dev server — renders the Accordion in browser
npm test           # runs all tests
npm run test:watch # watch mode for development
```

## Why These Tools

I went with **Vite** because it pairs natively with Vitest — one config for build and test, no drift between them. Fast HMR matters when you're iterating on components.

**Vitest + React Testing Library + user-event** for testing. RTL forces you to test from the user's perspective (roles, visibility, text) instead of implementation details, which is how I think about shared components — does it work for the person using it? user-event over fireEvent because it simulates real browser interactions more accurately (click sequencing, pointer events, focus).

**jsdom** as the test environment, configured at the project level so test files stay clean.

**TypeScript** in strict mode. A component library without prop types is a liability — consumers need autocomplete, compile-time checks, and exported interfaces they can reference.

## Project Structure

```
src/
  components/
    Accordion/
      Accordion.tsx
      Accordion.test.tsx
  test/
    setup.ts
```

Components are co-located with their tests. In a real library each folder would also have an `index.ts` barrel export, a styles file, and a Storybook story.

### A Few Design Decisions Worth Calling Out

**Content unmounts when collapsed.** The region wrapper stays in the DOM (so the aria relationship is always valid) but children unmount. This keeps the DOM lean and means assistive tech doesn't encounter hidden content. The alternative is CSS `display: none` — I went this route because the test spec asserts `queryByText` returns `null`, which requires the text node to be absent from the DOM entirely.

**State is a `Set<number>`.** O(1) for checking if a panel is open, adding, or removing. Simple and predictable.

**Static `index` as React key.** The items array is static — no reordering, no dynamic add/remove. Index is safe here. If items became dynamic, I'd add an `id` field to the item interface and key on that.

### Flexibility — Where I'd Take This Next

The current API takes an `items` array, which is clean for simple cases. For more complex use cases I'd refactor to a compound component pattern:

```tsx
<Accordion>
  <Accordion.Item>
    <Accordion.Header>Custom header with icons</Accordion.Header>
    <Accordion.Panel>Rich content, not just strings</Accordion.Panel>
  </Accordion.Item>
</Accordion>
```

This lets consumers control rendering — custom headers, nested components inside panels, conditional content. The state logic stays in the parent via context, the rendering moves to the consumer. That's the pattern I used at NCL for our Vue 3 component library and it scaled well across 5 product teams.

Other things I'd want the consumer to be able to configure:
- `defaultExpanded` — which panels start open
- `onChange` callback — notify parent when panels expand/collapse
- `disabled` on individual items
- Keyboard navigation (arrow keys between headers per WAI-ARIA spec)

## Future Improvements

These are things I'd add given more time:

- **ESLint** with `eslint-plugin-jsx-a11y` and `@typescript-eslint` — catch accessibility and type issues at lint time
- **Prettier** for consistent formatting across contributors
- **Storybook** for isolated component dev, visual regression testing, and living docs
- **Expand/collapse animation** — CSS transitions or framer-motion
- **CI pipeline** — GitHub Actions running tests and linting on every PR
- **Package exports** — configure `package.json` entry points for library consumers to install and import from