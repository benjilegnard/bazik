import type { StorybookConfig } from "@storybook/angular-vite";
import remarkGfm from "remark-gfm";
import { mergeConfig } from "vite";

const config: StorybookConfig = {
  stories: ["../**/*.@(mdx|stories.@(js|jsx|ts|tsx))"],
  addons: [
    {
      name: "@storybook/addon-docs",
      options: {
        mdxPluginOptions: {
          mdxCompileOptions: {
            remarkPlugins: [remarkGfm],
          },
        },
      },
    },
  ],
  framework: {
    name: "@storybook/angular-vite",
    options: {
      tsconfig: "libs/bazik/.storybook/tsconfig.json",
      inlineStylesExtension: "scss",
    },
  },
  // Resolve the `bazik/*` tsconfig path aliases to source (native in Vite 8).
  viteFinal: async (config) =>
    mergeConfig(config, {
      resolve: { tsconfigPaths: true },
    }),
};

export default config;
