import { observeMermaidFlowcharts } from './mermaidAccessibility';

const diagram = `<svg aria-roledescription="flowchart-v2">
  <title id="title-1">Setup</title>
  <desc id="desc-1">Request access and sign in.</desc>
  <g><text>Request access</text></g>
</svg>`;

describe('Mermaid flowchart accessibility', () => {
  let root: ShadowRoot;
  let container: HTMLElement;

  beforeEach(() => {
    root = document.createElement('div').attachShadow({ mode: 'open' });
    container = document.createElement('div');
    container.className = 'mermaid';
    root.appendChild(container);
  });

  it('exposes a rendered flowchart as one named and described image', () => {
    container.innerHTML = diagram;
    const disconnect = observeMermaidFlowcharts(root);
    expect(container.getAttribute('role')).toBe('img');
    expect(container.getAttribute('aria-labelledby')).toBe('title-1');
    expect(container.getAttribute('aria-describedby')).toBe('desc-1');
    expect(container.querySelector('svg')?.getAttribute('aria-hidden')).toBe(
      'true',
    );
    disconnect();
  });

  it('handles async rendering and stops observing on unmount', async () => {
    const disconnect = observeMermaidFlowcharts(root);
    container.innerHTML = diagram;
    await Promise.resolve();
    expect(container.getAttribute('role')).toBe('img');
    disconnect();
    root.innerHTML = `<div class="mermaid">${diagram}</div>`;
    await Promise.resolve();
    expect(root.querySelector('[aria-hidden]')).toBeNull();
  });

  it.each([
    diagram.replace('Setup', ' '),
    diagram.replace(/<desc.*<\/desc>/, ''),
    diagram.replace('flowchart-v2', 'sequence'),
    diagram.replace('<g>', '<g class="clickable">'),
    diagram.replace('<g>', '<g tabindex="0">'),
    diagram.replace('<g>', '<g><a href="/docs">Details</a>'),
  ])('preserves node access for %s', markup => {
    container.innerHTML = markup;
    const disconnect = observeMermaidFlowcharts(root);
    expect(container.hasAttribute('role')).toBe(false);
    expect(container.querySelector('[aria-hidden]')).toBeNull();
    disconnect();
  });
});
