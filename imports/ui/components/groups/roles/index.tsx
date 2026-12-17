import { Router } from "meteor/iron:router";
import { useTranslation } from "react-i18next";

import { GroupModel } from "/imports/api/groups/groups";
import { isPredefined } from "/imports/api/groups/lib/isRole";
import * as Alert from "/imports/api/alerts/alert";
import { unsubscribeFromAllRoles } from "/imports/api/groups/methods";

import { useRegionRoles } from "/imports/ui/hooks/useRegionRoles";
import { useUser } from "/imports/ui/hooks/react-meteor-data";
import { isManualSubscriptionVisible } from "/imports/api/groups/lib/rolePermissions";
import { useSearchParams } from "/imports/ui/hooks/react-meteor-router";

import { Role } from "./role";
import { Action } from "/imports/ui/components/PleaseLogin";

export function Roles({ group }: { group: GroupModel }) {
  const { t } = useTranslation();
  const user = useUser();
  const searchParams = useSearchParams();
  const [isLoading, regionRoles] = useRegionRoles(group.region);

  if (isLoading()) {
    return null;
  }

  return (
    <div id="subscribe">
      {searchParams.action === "unsubscribe" && (
        <Action
          onRender={async () => {
            // HACK this is not the right place to act on router actions
            try {
              // unsubscribe by email: leave the group entirely
              await unsubscribeFromAllRoles(group._id);

              Alert.success(
                t("group.roles.unsubscribed", "Unsubscribed from {GROUP}", {
                  GROUP: group.name,
                }),
              );
            } catch (err) {
              Alert.serverError(err, t("group.roles.unsubscribed.error", "Failed to unsubscribe"));
            }

            // After unsubscribe got to the event. Equals in route 'showGroup'.
            if (group.singleEvent && group.nextEvent) {
              Router.go("showEvent", group.nextEvent, { replaceState: true });
            }
          }}
        />
      )}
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
