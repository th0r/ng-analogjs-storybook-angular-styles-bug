import type { StorybookConfig } from '@analogjs/storybook-angular';

const config: StorybookConfig = {
  "stories": [
    "../src/**/*.stories.@(js|jsx|mjs|ts|tsx)"
  ],
  "addons": [],
  "framework": "@analogjs/storybook-angular"
};
export default config;
