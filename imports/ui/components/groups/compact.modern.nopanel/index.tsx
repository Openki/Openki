import { Router } from "meteor/iron:router";

import { GroupModel } from "/imports/api/groups/groups";

import { Thumb } from "../compact.modern/Thumb";

export interface Props {
  group: GroupModel;
}

export function GroupCompactNoPanel({ group }: Props) {
  return (
    <a className="d-block" href={Router.path("showGroup", group)}>
      <Thumb group={group} size="sm" withArrow={false} withBorder />
    </a>
  );
}
