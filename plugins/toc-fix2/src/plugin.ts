import { useEffect } from 'react';
import { createPlugin } from '@backstage/core-plugin-api';

import {
	createTechDocsAddonExtension,
	useShadowRoot,
	TechDocsAddonLocations,
} from '@backstage/plugin-techdocs-react';
import { GitAuditStylesAddon } from './addons/GitAuditStyles';
import { observeMermaidFlowcharts } from './addons/mermaidAccessibility';
import { TocFixer } from './addons/TocFixer';

export const tocFix2Plugin = createPlugin({
  id: 'toc-fix2',
});

// You must "provide" your Addon, just like any extension, via your plugin.
export const TocFix = tocFix2Plugin.provide(
	// This function "creates" the Addon given a component and location. If your
	// component can be configured via props, pass the prop type here too.
	createTechDocsAddonExtension({
		name: 'TocFix',
		location: TechDocsAddonLocations.Content,
		component: TocFixer,
	}),
);

export const GitAuditStyles = tocFix2Plugin.provide(
  createTechDocsAddonExtension({
    name: 'GitAuditStyles',
    location: TechDocsAddonLocations.Content,
    component: GitAuditStylesAddon,
  }),
);

function MermaidAccessibilityAddon() {
  const root = useShadowRoot();
  useEffect(() => (root ? observeMermaidFlowcharts(root) : undefined), [root]);
  return null;
}

export const MermaidAccessibility = tocFix2Plugin.provide(
  createTechDocsAddonExtension({
    name: 'MermaidAccessibility',
    location: TechDocsAddonLocations.Content,
    component: MermaidAccessibilityAddon,
  }),
);
