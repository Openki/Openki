import { Meteor } from "meteor/meteor";
import { ReactNode } from "react";

export async function renderToEmail(element: ReactNode) {
  if (Meteor.isServer) {
    const { renderToStaticMarkup } = await import("react-dom/server");
    // NOTE: `juice` is marked as an external dependency in `rspack.config.ts`,
    // so Rspack resolves it at runtime with a plain `require`. A native
    // dynamic `import()` crashes in Meteor's production runtime with
    // ERR_VM_DYNAMIC_IMPORT_CALLBACK_MISSING, and bundling `juice` fails,
    // because Meteor can not handle the import attributes syntax.
    // Example: `import * from "" with { type: "json" }`

    // This workaround can be removed when Meteor replaces Babel internally or adds the relevant plugin.
    const juice = (await import("juice")).default;

    // react can't handle DOCTYPE header, so we add the thing here.
    return juice(
      `<!DOCTYPE html>
<html xmlns="http://www.w3.org/1999/xhtml">
${renderToStaticMarkup(element).replaceAll("&#x27;", "'").replaceAll("&quot;", '"').replaceAll("&amp;", "&")}
</html>`,
    );
  }

  return "";
}
