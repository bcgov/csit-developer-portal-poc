const flowchart = 'div.mermaid > svg[aria-roledescription^="flowchart"]';

function exposeAsImage(svg: Element) {
  const container = svg.parentElement;
  const title = svg.querySelector('title');
  const description = svg.querySelector('desc');

  // Keep individual nodes accessible when the summary is incomplete or
  // the diagram contains links, Mermaid click handlers or other controls.
  if (
    !container ||
    !title?.id ||
    !title.textContent?.trim() ||
    !description?.id ||
    !description.textContent?.trim() ||
    svg.querySelector(
      'a, .clickable, [onclick], [tabindex], button, input, select, textarea, [role="button"], [role="link"]',
    )
  ) {
    return;
  }

  container.setAttribute('role', 'img');
  container.setAttribute('aria-labelledby', title.id);
  container.setAttribute('aria-describedby', description.id);
  svg.setAttribute('aria-hidden', 'true');
}

export function observeMermaidFlowcharts(root: ShadowRoot) {
  // Mermaid inserts the SVG asynchronously, sometimes after the page mounts.
  const observer = new MutationObserver(records => {
    for (const record of records) {
      record.addedNodes.forEach(node => {
        if (!(node instanceof Element)) return;
        if (node.matches(flowchart)) {
          exposeAsImage(node);
        } else {
          node.querySelectorAll(flowchart).forEach(exposeAsImage);
        }
      });
    }
  });
  observer.observe(root, { childList: true, subtree: true });
  root.querySelectorAll(flowchart).forEach(exposeAsImage);
  return () => observer.disconnect();
}
