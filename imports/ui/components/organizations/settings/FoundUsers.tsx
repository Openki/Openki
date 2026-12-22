import { OrganizationModel } from "/imports/api/organizations/organizations";
import { useFindFilter } from "/imports/api/users/publications";
import { UserModel } from "/imports/api/users/users";
import { AddMember } from "/imports/ui/components/organizations/settings/AddMember";

export function FoundUsers({
  organization,
  userSearch,
  onAdd,
}: {
  organization: OrganizationModel;
  userSearch: string;
  onAdd: (user: UserModel) => void;
}) {
  const [isLoading, users] = useFindFilter(userSearch, {
    exclude: organization.members.map((m) => m.user),
  });

  if (isLoading()) {
    return null;
  }

  return (
    <>
      {users.map((user) => (
        <AddMember key={user._id} user={user} onClick={onAdd} />
      ))}
    </>
  );
}
