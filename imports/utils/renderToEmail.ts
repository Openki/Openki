import { Meteor } from "meteor/meteor";
import { ReactNode } from "react";

export async function renderToEmail(element: ReactNode) {
  if (Meteor.isServer) {
    const { renderToStaticMarkup } = await import("react-dom/server");
    // NOTE: Do not turn this into a native dynamic `import()` (e.g. with
    // `webpackIgnore`) and do not mark `juice` as an external dependency.
    // A native dynamic `import()` crashes in Meteor's production runtime with
    // ERR_VM_DYNAMIC_IMPORT_CALLBACK_MISSING, and an external `juice` gets
    // compiled by Meteor's bundler, whose runtime can not resolve the
    // transitive npm dependencies of `juice` (e.g. `postcss-nesting`).
    // Rspack fully bundles `juice`, including its JSON import attributes.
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
