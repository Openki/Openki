import { Meteor } from "meteor/meteor";
import { Mongo } from "meteor/mongo";
import { runBackgroundTasks } from "/imports/utils/background-tasks";

/** DB-Model */

export interface GroupDiscussionEntity {
  /** ID */
  _id: string;
  title: string;
  text: string;
  /** users ID, undefined if anonymous comment */
  userId?: string;
  groupId: string;
  eventId?: string | undefined;
  notifyAll?: boolean | undefined;

  time_created: Date;

  time_updated: Date;
  /** Parent GroupDiscussion ID (optional) */
  parentId?: string;
}

export class GroupDiscussionsCollection extends Mongo.Collection<GroupDiscussionEntity> {
  /**
   * @param name The name of the collection in the database. Only change when you really now what you do. Currently it is only needed for old db migration updates. To deal with renaming database collections.
   */
  constructor(name = "GroupDiscussions") {
    super(name);

    if (Meteor.isServer && runBackgroundTasks) {
      this.createIndex({ groupId: 1 });
    }
  }
}
export const GroupDiscussions = new GroupDiscussionsCollection();
