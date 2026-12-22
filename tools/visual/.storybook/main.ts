import type { StorybookConfig } from "@storybook/react-vite";
export default {
  framework: "@storybook/react-vite",
  stories: [
    "../*.stories.tsx",
    ...(process.env.DUCTURA_UI
      ? ["../.ui/components/save-status/*.stories.tsx"]
      : []),
  ],
  addons: ["@storybook/addon-docs", "@storybook/addon-mcp"],
  features: { componentsManifest: true },
} satisfies StorybookConfig;
