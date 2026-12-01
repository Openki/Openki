import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { z } from "zod";

const jsonCodec = <T extends z.core.$ZodType>(schema: T) =>
  z.codec(z.string(), schema, {
    decode: (jsonString, ctx) => {
      try {
        return JSON.parse(jsonString);
      } catch (err) {
        ctx.issues.push({
          code: "invalid_format",
          format: "json",
          input: jsonString,
          // @ts-expect-error JSON.parse throws proper `Error`s
          message: err.message,
        });
        return z.NEVER;
      }
    },
    encode: (value) => JSON.stringify(value),
  });

const versionSchema = z.object({
  basic: z.string(),
  complete: z.string(),
  branch: z.string(),
  commit: z.string(),
  commitShort: z.string(),
  commitDate: z.string(),
});

export type OpenkiVersion = z.infer<typeof versionSchema>;

const defaultVersion: OpenkiVersion = {
  basic: "v0.0.0",
  complete: "v0.0.0-000",
  branch: "definitely-not-prod",
  commit: "4real123",
  commitShort: "4real",
  commitDate: "2013-06-27",
};

/**
 * Parse `process.env` to catch errors and return a consistent build environment.
 */
export function parseBuildEnvVariables(Meteor: { isDevelopment: boolean; isBuild: boolean }) {
  const parsedEnv = z
    .object({
      /** Run the dev server together with a local SSL proxy. Used to test features like OAuth. */
      OPENKI_LOCALHOST_SSL: z.stringbool().default(false),
    })
    .parse(process.env);

  const version = getVersion(Meteor);

  return {
    isLocalhostSSLEnabled: parsedEnv.OPENKI_LOCALHOST_SSL,
    // Serialize the validated version back into a JSON string so it can be injected into the app.
    VERSION: jsonCodec(versionSchema).encode(version),
  };
}

/**
 * Get version info and build metadata that will be included in the built app.
 */
function getVersion(Meteor: { isDevelopment: boolean; isBuild: boolean }) {
  let version: string | undefined = undefined;
  try {
    // This file is written by `ci/update-version.sh` during the build.
    version = readFileSync(resolve(import.meta.dirname, "../server/version.json"), "utf-8");
  } catch (error) {
    if (Meteor.isBuild) {
      throw new Error("Missing file: server/version.json is required when building", {
        cause: error,
      });
    }
    // During development, ignore errors when the file doesn't exist.
  }

  if (Meteor.isDevelopment || !Meteor.isBuild) {
    return jsonCodec(versionSchema).optional().default(defaultVersion).decode(version);
  }

  if (!version) {
    throw new Error("Failed to read file server/version.json");
  }

  return jsonCodec(versionSchema).decode(version);
}
