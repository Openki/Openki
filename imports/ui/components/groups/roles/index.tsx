import { GroupModel } from "/imports/api/groups/groups";
import { isPredefined } from "/imports/api/groups/lib/isRole";

import { useRegionRoles } from "/imports/ui/hooks/useRegionRoles";
import { useUser } from "/imports/ui/hooks/react-meteor-data";
import { isManualSubscriptionVisible } from "/imports/api/groups/lib/teamPermissions";

import { Role } from "./role";

export function Roles({ group }: { group: GroupModel }) {
  const user = useUser();
  const [isLoading, regionRoles] = useRegionRoles(group.region);

  if (isLoading()) {
    return null;
  }

  return (
    <div id="subscribe">
      {group.roles
        /* Show custom roles and predefined roles that exists in the region's roles */
        .filter((role) => !isPredefined(role) || regionRoles.some((r) => r.id === role.id))
        /* Only show roles that can be manually subscribed or are already subscribed */
        .filter((role) => isManualSubscriptionVisible(regionRoles, group, user, role))
        .map((role) => (
          <Role key={role.id} group={group} role={role} />
        ))}
    </div>
  );
}
