import { GroupTemplate, RoleEntity } from "/imports/utils/PublicSettings";

export interface RegionTemplate {
  _id: string;
  name: string;
  nameEn: string;
  loc?: [number, number];
  tz: string;
  /** description for the user */
  description?: string;
  calendarStartDate?: "twoDaysAgo" | "weekStart";
  defaultTeamOrganizations?: string[];
  singleEvents?: boolean;
  country?: string;
  region?: string;
  tenant?: string;
  admin?: string;
  custom?: {
    siteName?: string;
    siteStage?: string;
    headerLogo?: {
      src: string;
      alt: string;
    };
    emailLogo?: string;
  };
  dashboard?: {
    entity: "organization" | "group" | "groupWithoutPropose" | "event" | "eventsMap" | "propose";
    title?: string;
    query?: string;
    showAll?: {
      link?: string;
      text?: string;
    };
  }[];
  map?: {
    crs?: "Simple";
    api: "c3nav";
    apiUrl: string;
    layers: {
      name: string;
      level: number;
      tileUrl: string;
    }[];
    defaultLevel: number;
    maxZoom: number;
    attribution: string;
  };
  roles?: RoleEntity[];
  groupTemplates?: GroupTemplate[];
  allowUserCustomRoleCreation: boolean;
}
