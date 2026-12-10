import { Meteor } from "meteor/meteor";

import { Version } from "/imports/api/version/version";

import { runBackgroundTasks } from "/imports/utils/background-tasks";
import type { OpenkiVersion } from "/rspack/build-env.mjs";

/**
 * The VERSION global constant includes information like the Git commit hash, date, and branch.
 * It is injected by the Rspack build process as a JSON string.
 * This is turn and stored in the MongoDB `Version` collection at first startup.
 *
 * How the version information is used:
 * 1) Shown in the footer of the web app to show the running version.
 * 2) Useful for debugging.
 * 3) Helps us use the correct app code version when restoring old DB backups.
 */
declare const VERSION: OpenkiVersion;

if (runBackgroundTasks) {
  Meteor.startup(async () => {
    const runningVersion = await Version.findOneAsync();

    if (
      !runningVersion ||
      runningVersion.complete !== VERSION.complete ||
      runningVersion.commit !== VERSION.commit
    ) {
      const newVersion = {
        ...VERSION,
        activation: new Date(),
      };
      await Version.upsertAsync({}, newVersion);
    }
    await Version.updateAsync({}, { $set: { lastStart: new Date() } });
  });
}
