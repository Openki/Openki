import { GroupDiscussions } from "../../group-discussions/group-discussions";
import { Groups } from "../../groups/groups";
import { Log } from "../../log/log";
import { sanitizeHtml } from "/imports/utils/html-tools";
import { sum } from "/imports/utils/sum";

import { ensure } from "../ensureFixture";
import { fixtureGroupDiscussions, type FixtureGroupWithDiscussions } from "./data";

/**
 * Shift the fixed dates into the recent past while preserving the deltas
 * between the entries, so the discussions appear to be created recently.
 */
function getDiscussionsWithUpdatedDates({
  discussions,
  offsetDays,
}: {
  discussions: FixtureGroupWithDiscussions["discussions"];
  offsetDays: number;
}) {
  const entries = discussions.flatMap((discussion) => [
    { ...discussion, parentId: undefined, createdAt: new Date(discussion.createdAt) },
    ...(discussion.replies ?? []).map((reply) => ({
      ...reply,
      title: "",
      parentId: discussion._id,
      createdAt: new Date(reply.createdAt),
    })),
  ]);

  const sorted = entries.toSorted((a, b) => a.createdAt.getTime() - b.createdAt.getTime());

  /**
   * By comparing with the newest entry, we can preserve the relative times between entries
   */
  const newestCreatedAt = sorted.at(-1)?.createdAt.getTime();
  if (!newestCreatedAt) {
    throw new Error("Expected to find at least one discussion");
  }
  const now = Date.now();

  return sorted.map((entry) => {
    const delta = newestCreatedAt - entry.createdAt.getTime();
    // Update the date so the entries appear to be created recently,
    // but still preserving the delta relative to the newest entry.
    return { ...entry, createdAt: new Date(now - offsetDays * 24 * 60 * 60 * 1000 - delta) };
  });
}

const usernamesToUserIds = new Map<string, string>();

/**
 * Ensure that a user exists and return their userId.
 *
 * Caches results since many discussions will be written by the same users.
 */
async function getUserId(username: string) {
  const existingId = usernamesToUserIds.get(username);
  if (existingId) {
    return existingId;
  }

  const userId = (await ensure.user(username))._id;
  usernamesToUserIds.set(username, userId);
  return userId;
}

async function insertFixtureDiscussions(
  group: { _id: string; name: string },
  fixture: (typeof fixtureGroupDiscussions)[number],
) {
  await Promise.all(
    getDiscussionsWithUpdatedDates({ discussions: fixture.discussions, offsetDays: 5 }).map(
      async ({ _id, title, text, user, createdAt, parentId }) => {
        const userId = await getUserId(user);

        await GroupDiscussions.insertAsync({
          _id,
          title,
          text: sanitizeHtml(text),
          groupId: group._id,
          userId,
          time_created: createdAt,
          time_updated: createdAt,
          ...(parentId ? { parentId } : {}),
        });
      },
    ),
  );
}

export async function create() {
  await Promise.all(
    fixtureGroupDiscussions.map(async (fixture) => {
      const group = await Groups.findOneAsync({ name: fixture.groupName });
      if (!group) {
        throw new Error(
          `Expected group with name "${fixture.groupName}" to exist. It may have been renamed or deleted.\n\nPlease re-create the testdata for groups or reset the DB.`,
        );
      }

      await insertFixtureDiscussions(group, fixture);
    }),
  );

  Log.record("testdata", ["GroupDiscussions"], {
    message: `Inserted ${sum(fixtureGroupDiscussions.map((fixture) => fixture.discussions.length))} group discussion fixtures.`,
  });
}

/**
 * Re-create the deterministic discussions for a single group.
 *
 * Used to reset the testdata, e.g. through the test-only reset route.
 */
export async function createForGroup(group: { _id: string; name: string }) {
  const fixture = fixtureGroupDiscussions.find(
    (fixtureGroup) => fixtureGroup.groupName === group.name,
  );

  if (fixture) {
    await insertFixtureDiscussions(group, fixture);
  }
}
