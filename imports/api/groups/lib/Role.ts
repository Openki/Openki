import { type RolePattern } from "/imports/api/groups/lib/RolePattern";
import { type Type } from "/imports/utils/CustomChecks";
import { RoleEntity } from "/imports/utils/PublicSettings";

export const RoleType = {
  Predefined: "predefined",
  Custom: "custom",
} as const;

export type Role = Type<typeof RolePattern>;

export const predefinedRole = <T extends string>(id: T) =>
  ({ id, type: RoleType.Predefined }) as const;

export const SystemRoles = {
  Participant: predefinedRole("participant"),
  Mentor: predefinedRole("mentor"),
} as const;

export function rolesWith(
  regionRoles: RoleEntity[],
  predicate: (role: RoleEntity) => boolean | undefined,
) {
  return regionRoles.filter((r) => predicate(r)).map((r) => predefinedRole(r.id));
}
