import { UserModel } from "/imports/api/users/users";
import { MakeTeam } from "./MakeTeam";
import { Remove } from "./Remove";
import { RemoveTeam } from "./RemoveTeam";

export function Tools({
  organizationId,
  isTeam,
  makeTeamConfirmHint,
  user,
  userIsEditor,
  onRemove,
  onRemoveTeam,
  onMakeTeam,
}: {
  organizationId: string;
  isTeam?: boolean | undefined;
  makeTeamConfirmHint: string;
  user: UserModel | undefined;
  userIsEditor: boolean;
  onRemove: (organizationId: string) => void;
  onRemoveTeam: (organizationId: string) => void;
  onMakeTeam: (organizationId: string) => void;
}) {
  return (
    <>
      {(!!user?.canPromoteWith(organizationId) || userIsEditor) && (
        <li className="dialog-dropdown-btn">
          <Remove organizationId={organizationId} onClick={() => onRemove(organizationId)} />
        </li>
      )}
      {userIsEditor && (
        <li className="dialog-dropdown-btn">
          {isTeam ? (
            <RemoveTeam
              organizationId={organizationId}
              onClick={() => onRemoveTeam(organizationId)}
            />
          ) : (
            <MakeTeam
              organizationId={organizationId}
              confirmHint={makeTeamConfirmHint}
              onClick={() => onMakeTeam(organizationId)}
            />
          )}
        </li>
      )}
    </>
  );
}
