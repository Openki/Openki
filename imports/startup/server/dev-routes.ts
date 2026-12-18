import { Meteor } from "meteor/meteor";
import { WebApp } from "meteor/webapp";
import { check } from "meteor/check";
import { createAuthMiddleware } from "meteor/accounts-express";

import { NotEmptyString } from "/imports/utils/CustomChecks";
import { GroupChatMessages } from "/imports/api/group-chat-messages/group-chat-messages";
import { GroupDiscussions } from "/imports/api/group-discussions/group-discussions";
import { Groups } from "/imports/api/groups/groups";
import { Users, type UserEntity } from "/imports/api/users/users";
import { createForGroup } from "/imports/api/fixtures/group-discussions/create";

if (!Meteor.isDevelopment) {
  throw new Error("Dev only routes");
}

// HACK: This TEST ONLY route is needed because we run all Cypress tests from the client side
// where we can not make direct DB queries to reset the DB before each test suite runs.
// Using a Meteor Method ended up causing weird errors, so using Express HTTP handler was a simpler solution
WebApp.handlers.use(
  "/_test_only/group-chat-messages/reset/:groupId/:roleId",
  createAuthMiddleware({ required: true }),
  async (req, res) => {
    const user = (await Users.findOneAsync((req as typeof req & { userId: string }).userId, {
      projection: { privileges: 1 },
    })) as undefined | Pick<UserEntity, "privileges">;

    if (!user || !user.privileges?.includes("admin")) {
      throw new Meteor.Error(403, "Admin permission required");
    }

    const { groupId, roleId } = req.params;

    check(groupId, NotEmptyString());
    check(roleId, NotEmptyString());

    await GroupChatMessages.removeAsync({ groupId, roleId });

    res.sendStatus(200);
  },
);

// HACK: This TEST ONLY route resets the deterministic discussion fixtures of a
// group, so tests that modify the discussions (e.g. deleting comments) are
// repeatable without resetting the whole DB.
WebApp.handlers.use(
  "/_test_only/group-discussions/reset/:groupId",
  createAuthMiddleware({ required: true }),
  async (req, res) => {
    const user = (await Users.findOneAsync((req as typeof req & { userId: string }).userId, {
      projection: { privileges: 1 },
    })) as undefined | Pick<UserEntity, "privileges">;

    if (!user || !user.privileges?.includes("admin")) {
      throw new Meteor.Error(403, "Admin permission required");
    }

    const { groupId } = req.params;

    check(groupId, NotEmptyString());

    const group = await Groups.findOneAsync(groupId);
    if (!group) {
      throw new Meteor.Error(404, "no such group");
    }

    await GroupDiscussions.removeAsync({ groupId });
    await createForGroup(group);

    res.sendStatus(200);
  },
);
