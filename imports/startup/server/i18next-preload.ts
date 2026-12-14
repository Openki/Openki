import i18next from "i18next";
import { PublicSettings } from "/imports/utils/PublicSettings";

// In the production bundle the server can not load the translations through
// the lazy backend in `imports/startup/both/i18next.ts`: `import.meta.glob`
// emits every translation file as an async chunk into `private/build-chunks/`,
// and the require path baked into the bundle only resolves while running from
// the repository (development). In a deployed Meteor bundle those requires
// fail with MODULE_NOT_FOUND, so i18next renders the translation keys instead
// of the texts (e.g. `email.base.greeting` in password reset mails).
// Therefore we inline all translations on the server and register them in the
// resource store directly, which makes the async loading in the backend a
// no-op. Since i18next 27 the store is the supported way to add resources
// after `init` (`i18next.services.resourceStore`).
//
// import.meta.glob() is a vite specific feature
const files = import.meta.glob<TranslationResource>("/imports/startup/both/i18n/**/*.json", {
  import: "default",
  eager: true,
});

type TranslationResource = Record<string, string>;

// Resolve the translation resource for a given language and namespace.
// The "common" namespace uses files directly inside the i18n directory,
// while all other namespaces have their own subdirectory.
const resource = (language: string, namespace: string): TranslationResource | undefined => {
  const path =
    namespace === "common"
      ? `/imports/startup/both/i18n/${language}.json`
      : `/imports/startup/both/i18n/${namespace}/${language}.json`;

  return files[path];
};

// Extract all available language codes from the translation file paths.
// Supported structures:
//   i18n/de.json           -> de
//   i18n/roles/de.json     -> de
const languageCodes = new Set(
  Object.keys(files).map((path) => {
    const relativePath = path.replace("/imports/startup/both/i18n/", "");

    const segments = relativePath.replace(/\.json$/, "").split("/");

    return segments.length === 1 ? segments[0] : segments[1];
  }),
);

// The i18next 27 type definitions do not expose addResourceBundle
// on the resource store, although the method is available at runtime.
// Define the missing method signature locally to avoid spreading
// the type assertion throughout the code.
type ResourceStoreWithAddBundle = typeof i18next.services.resourceStore & {
  addResourceBundle(
    lng: string,
    ns: string,
    resources: TranslationResource,
    deep?: boolean,
    overwrite?: boolean,
  ): void;
};

const resourceStore = i18next.services.resourceStore as ResourceStoreWithAddBundle;

for (const language of languageCodes) {
  // A custom language mapping allows language-specific translations
  // to override the base language (e.g. de -> de-zuerich-lernt).
  const customLanguageCode = PublicSettings.i18nMapping?.[language];

  for (const namespace of ["common", "roles"]) {
    const translations = resource(language, namespace);

    // Custom language mappings only apply to the "common" namespace.
    const custom =
      namespace === "common" && customLanguageCode
        ? resource(customLanguageCode, namespace)
        : undefined;

    // Skip namespaces for which neither a base nor a custom resource exists.
    if (!translations && !custom) continue;

    // Merge custom translations on top of the base translations.
    // Since translation resources are flat, a shallow merge is sufficient.
    const mergedTranslations = {
      ...translations,
      ...custom,
    };

    // Register the merged resources in i18next.
    // Deep merging is enabled for compatibility with the resource store,
    // and overwrite ensures that the provided translations take precedence.
    resourceStore.addResourceBundle(
      language,
      namespace,
      mergedTranslations,
      /* deep: */ true,
      /* overwrite: */ true,
    );
  }
}
