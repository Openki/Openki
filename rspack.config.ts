import { defineConfig } from "@meteorjs/rspack";
import { DefinePlugin, type SwcLoaderJscConfig } from "@rspack/core";
import { createRequire } from "node:module";

import { parseBuildEnvVariables } from "./rspack/build-env.mts";
import { I18nextExtractorPlugin } from "./rspack/i18next-extractor-plugin.mts";
import i18nextConfig from "./i18next.config.mjs";
import pkg from "./package.json" with { type: "json" };

const require = createRequire(import.meta.filename);

export default defineConfig((Meteor) => {
  const parsedEnv = parseBuildEnvVariables(Meteor);
  const swcConfig = Meteor.extendSwcConfig({
    jsc: {
      transform: { react: { runtime: "automatic" } },
    },
  });

  // Remove Meteor's default target so we have full control over the output
  delete (swcConfig.jsc as SwcLoaderJscConfig)?.target;

  swcConfig.env = Meteor.isServer
    ? {
        targets: { node: "26" },
      }
    : {
        mode: "usage",
        coreJs: "3.51",
        targets: pkg.browserslist,
      };

  return {
    // Enable verbose Rspack logging.
    // Uncomment if you need to debug something related to Rspack.
    // To debug Meteor SWC compilation, set `meteor.modern.verbose` in `package.json` to `true`.
    // stats: "detailed",
    // infrastructureLogging: {
    //   level: "info",
    // },
    plugins: [
      // The i18n plugin extracts translation strings and regenerates i18n resource types.
      // This plugin can be disabled if you want faster rebuilds.
      Meteor.isDevelopment &&
        new I18nextExtractorPlugin({ config: i18nextConfig, initial: false, quiet: true }),
      // Static compile-time variables. Boolean values allow dead-code elimination in production.
      new DefinePlugin({
        isLocalhostSSLEnabled: parsedEnv.isLocalhostSSLEnabled,
        // Freeze the Version information to prevent modifications during runtime.
        VERSION: `Object.freeze(${parsedEnv.VERSION})`,
      }),
    ],
    ...swcConfig,
    ...(Meteor.isClient && {
      resolve: {
        // Skip resolution for `node:*` built-in modules when building the client
        fallback: {
          path: false,
          util: false,
          "fs/promises": false,
          async_hooks: false,
          stream: false,
          assert: false,
        },
      },
    }),
    module: {
      rules: [
        // Rspack executes loaders right to left (which is bottom up in this file):
        // 1) Transform Sass into CSS using `sass-loader`.
        // 2) Improve CSS browser compatibility with LightningCSS (similar to Autoprefixer).
        // Learn more: https://rspack.rs/guide/features/loader#combining-multiple-loaders
        {
          test: /\.s?css$/i,
          type: "css",
          use: [
            // https://rspack.rs/guide/builtin-loaders/lightningcss-loader
            "builtin:lightningcss-loader",
            {
              loader: "sass-loader",
              options: {
                api: "modern-compiler",
                implementation: require("sass-embedded"),
                sassOptions: {
                  // Silence deprecations in bootstrap that we can not change.
                  quietDeps: true,
                  // Allow deprecated `@import` syntax to keep the existing Sass code as it is.
                  // It will be supported for a long time until Sass 3.0.
                  silenceDeprecations: ["import"],
                },
              },
            },
          ],
        },
        // Include fonts imported into TS/JS modules as assets in the built application.
        {
          test: /\.(woff2?|eot|ttf|otf)$/i,
          type: "asset/resource",
          generator: {
            filename: "fonts/[name][ext]",
            publicPath: Meteor.isDevelopment ? "/__rspack__/" : "/",
          },
        },
        // JSONC loader: parse JSON with Comments files
        {
          test: /\.jsonc$/i,
          type: "json",
          use: [
            {
              loader: require.resolve("./rspack/jsonc-loader.cjs"),
            },
          ],
        },
        ...(Meteor.isServer
          ? [
              {
                // `cheerio/slim` (used by `juice`) default-imports `dom-serializer`.
                // Because both `import` and `require` are in `conditionNames`,
                // Rspack resolves `dom-serializer` to its CommonJS build and
                // binds the module namespace object instead of `.default`,
                // which crashes with "render is not a function". Restrict
                // matching modules to ESM conditions so that the ESM build of
                // `dom-serializer` is used.
                test: /node_modules[\\/]cheerio[\\/]/,
                resolve: { conditionNames: ["import", "node", "default"] },
              },
            ]
          : []),
      ],
    },
  };
});
