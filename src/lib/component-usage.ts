import type { Demo } from "../data/component-catalog";

/** Generate copyable Astro markup from the same inputs as a live demo. */
export function componentUsage(name: string, demo: Demo): string {
  if (demo.usage) return demo.usage;
  const attributes = Object.entries(demo.props ?? {}).map(([key, value]) => {
    const expression = JSON.stringify(value, null, 2);
    return `  ${key}={${expression.replace(/\n/g, "\n  ")}}`;
  });
  const opening = [`<${name}`, ...attributes].join("\n");
  const children: string[] = [];

  if (demo.slot) {
    children.push(`  <Fragment set:html={${JSON.stringify(demo.slot)}} />`);
  }
  for (const [slot, html] of Object.entries(demo.slots ?? {})) {
    children.push(
      `  <Fragment slot={${JSON.stringify(slot)}} set:html={${JSON.stringify(html)}} />`,
    );
  }

  if (children.length === 0) {
    return attributes.length > 0 ? `${opening}\n/>` : `<${name} />`;
  }

  return `${opening}>\n${children.join("\n")}\n</${name}>`;
}
