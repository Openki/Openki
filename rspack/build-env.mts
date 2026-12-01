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
export function parseBuildEnvVariables(Meteor: { isDevelopment: boolean }) {
  const parsedEnv = z
    .object({
      /** Run the dev server together with a local SSL proxy. Used to test features like OAuth. */
      OPENKI_LOCALHOST_SSL: z.stringbool().default(false),
      /** Injected version info and build metadata that will be included in the built app */
      OPENKI_VERSION: Meteor.isDevelopment
        ? jsonCodec(versionSchema).optional().default(defaultVersion)
        : jsonCodec(versionSchema),
    })
    .parse(process.env);

  return {
    isLocalhostSSLEnabled: parsedEnv.OPENKI_LOCALHOST_SSL,
    // Serialize the validated version back into a JSON string so it can be injected into the app.
    VERSION: jsonCodec(versionSchema).encode(parsedEnv.OPENKI_VERSION),
  };
}
