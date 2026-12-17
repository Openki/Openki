import { Match } from "meteor/check";
import { Meteor } from "meteor/meteor";
import merge from "deepmerge";

import { Deprecated, NotEmptyString, Record, StringEnum, Type } from "/imports/utils/CustomChecks";
import { LocalizedValue, LocalizedValuePattern } from "/imports/utils/getLocalizedValue";

export const RoleEntityPattern = {
  /** A unique name for the role, e.g. "team". This key is used to connect the role with i18n strings */
  id: String,

  appearance: {
    /** Icon class string from font-awesome ex: "fa-solid fa-bullhorn" */
    icon: String,

    /**
     * The role appears as "proposed only" in the member list.
     * @default true
     */
    proposal: Match.Maybe(Boolean),

    /**
     * The role appears in the filter on the search view. Show all filters -> Roles -> Looking for a ...
     * @default true
     */
    filter: Match.Maybe(Boolean),

    /**
     * Each role can have custom translations.
     * You only need to include the keys you want to change.
     * If a key is not defined in your overrides, the default translation from
     * `i18n/roles/*.json` will be used instead.
     */
    translations: Match.Maybe({
      /**
       * A short label that appears next to the user or can be used in a text.
       * If you define your own role and it is specified, it will be used when generating fallback strings.
       */
      short: Match.Maybe(LocalizedValuePattern),

      /**
       * A short description, shown on group create/edit.
       *
       * @default: "{ROLE_upperFirst}"
       * @example: "a host that provides a place"
       */
      description: Match.Maybe(LocalizedValuePattern),

      /**
       * A call to action, shown on the button to subscribe as a role to a group.
       *
       * @default: "I can be {ROLE}"
       * @example: "I have a place to host this"
       */
      subscribe: Match.Maybe(LocalizedValuePattern),

      /**
       * A message, shown after a user has subscribe. `\n` can be used to add a linebreak.
       * The variable `{GUIDE}` can be used to show the link from the `groupGuideLink`
       * setting from `settings.json`.
       *
       * @default: ""
       * @example: "If not done already, please mention your experiences on the topic in your personal
       *          message.\n\n{GUIDE}"
       */
      "group.firstSteps": Match.Maybe(LocalizedValuePattern),

      /**
       * A message send to the coordination team, after a user has subscribe. `\n` can be used to
       * add a linebreak. The variable `{USER}` and `{GROUP}` are available.
       *
       * @default: "{USER} just joined {GROUP} as {ROLE}"
       * @example: "{USER} just joined {GROUP} as mentor\n\nIf you like them to collaborate feel free
       *          to contact them. You can give them rights to edit {GROUP} and make them part of the
       *          coordination team by clicking the megaphone next to their name."
       */
      "notification.join.mail.intro": Match.Maybe(LocalizedValuePattern),

      /*
       * The following keys can be customized for each role, but this is not usually necessary and is
       * only recommended if you wish to customize the role very specifically and precisely.
       */
      "group.messageInfo": Match.Maybe(LocalizedValuePattern),
      subscribed: Match.Maybe(LocalizedValuePattern),
      "find.roleNeeded": Match.Maybe(LocalizedValuePattern),
      "groupList.statusTitle.roleNeeded": Match.Maybe(LocalizedValuePattern),
      "groupList.statusTitle.roleOccupied": Match.Maybe(LocalizedValuePattern),
      "groupList.statusTitle.roleOccupiedByUser": Match.Maybe(LocalizedValuePattern),

      /*
       * The following keys can be customized for each role, but this is usually neither necessary
       * nor recommended, as they already have good fallback options.
       */
      "notification.join.mail.subject": Match.Maybe(LocalizedValuePattern),
      "group.history.userSubscribed": Match.Maybe(LocalizedValuePattern),
      "group.history.userUnsubscribed": Match.Maybe(LocalizedValuePattern),
      "profile.myGroupListCurrent": Match.Maybe(LocalizedValuePattern),
      "profile.myGroupListPast": Match.Maybe(LocalizedValuePattern),
      "profile.userGroupListCurrent": Match.Maybe(LocalizedValuePattern),
      "profile.userGroupListPast": Match.Maybe(LocalizedValuePattern),
    }),
  },

  behavior: {
    /**
     * The role is always added to the group on creation.
     * @default false
     */
    preset: Match.Maybe(Boolean),

    /**
     * The role can be edited (added/removed to the group) after a group has been created
     * by the editors of a group.
     * @default true
     */
    editable: Match.Maybe(Boolean),

    /**
     * All members of this role have a chat together.
     * @default false
     */
    hasChat: Match.Maybe(Boolean),

    subscription: Match.Maybe({
      /**
       * This setting specifies when the role is displayed in the group so that the user can subscribe to it.
       * @default "always"
       */
      manual: Match.Maybe(
        StringEnum(
          /* Manual subscription is always possible. */
          "always",
          /* Manual subscription is only possible if no one else has already subscribed. */
          "unless-occupied",
        ),
      ),

      /**
       * This role is given to a user when they propose a new group.
       * `behavior.preset` needs also be `true` to get this working.
       * @default false
       */
      onPropose: Match.Maybe(Boolean),

      /**
       * This role is given to a user on rsvp to a event.
       * @default false
       */
      onRsvp: Match.Maybe(Boolean),
    }),

    notifications: Match.Maybe({
      /**
       * Get an notification if a user subscribe to the group.
       * @default false
       */
      onJoin: Match.Maybe(Boolean),

      /**
       * Get an notification if a user rsvp to an event of the group.
       * @default false
       */
      onRsvp: Match.Maybe(Boolean),

      /**
       * Get an notification if a user posts a comment in the group discussion.
       * @default false
       */
      onComment: Match.Maybe(Boolean),
    }),
  },

  permissions: {
    /**
     * Members of this role can edit the group (name, description, and other fields), create events,
     * see detailed history (add/remove organizations) and send message to all participants from a event.
     * @default false
     */
    editGroup: Match.Maybe(Boolean),

    /**
     * Members of this role can delete posts of other users in the group discussion.
     * @default false
     */
    moderateDiscussion: Match.Maybe(Boolean),

    /**
     * Members of this role can send a message to all members of a group or to all participants
     * in an event.
     * @default false
     */
    notifyAllMembers: Match.Maybe(Boolean),

    /**
     * Have access to all role chats within a group.
     * @default false
     */
    accessAllChats: Match.Maybe(Boolean),

    /**
     * Members of this role can assign other users to those roles. Use with caution: Depending on
     * the settings, users may be able to grant themselves additional permissions by assigning
     * themselves the role.
     *
     * For all custom roles use "CustomRole".
     */
    assignRoles: Match.Optional([String]),
  },
};

export type RoleEntity = Type<typeof RoleEntityPattern>;

/**
 * A role reference as it is used in a group. Predefined roles come from the instance/region
 * settings, custom roles are created for the group only.
 * Mirrors `GroupRolePattern` from `imports/api/groups/groups.ts`.
 */
export const GroupTemplateRolePattern = Match.OneOf(
  {
    /** The id of a predefined role, e.g. "team". This key is used to connect the role with i18n strings */
    id: NotEmptyString(),
    type: StringEnum("predefined"),
  },
  {
    /** For custom roles the id is not used and can be empty */
    id: String,
    /** The label shown to the users */
    label: NotEmptyString(),
    type: StringEnum("custom"),
  },
);

export const GroupTemplatePattern = {
  /**
   * The name of the template.
   * The value can be a translation key from i18next defined in code, a string or a object
   * with key & values for every language eg. `{ "en": "...", "de": "...", ... }`
   */
  name: LocalizedValuePattern,

  /**
   * The description of the template.
   * The value can be a translation key from i18next defined in code, a string or a object
   * with key & values for every language eg. `{ "en": "...", "de": "...", ... }`
   */
  description: Match.Maybe(LocalizedValuePattern),

  /** The roles the group gets when the template is chosen */
  roles: [GroupTemplateRolePattern] as [typeof GroupTemplateRolePattern],
};

/**
 * A role reference as it is used in a group, see `GroupRole` from `imports/api/groups/groups.ts`.
 */
export type GroupTemplateRole =
  | { id: string; type: "predefined" }
  | {
      id: string;
      label: string;
      type: "custom";
    };

export interface GroupTemplate {
  name: LocalizedValue;
  description?: LocalizedValue | undefined | null;
  roles: GroupTemplateRole[];
}

export const RoleEntityDefault = {
  appearance: {
    proposal: true,
    filter: true,
  },
  behavior: {
    preset: false,
    editable: true,
    subscription: {
      manual: "always" as NonNullable<
        NonNullable<RoleEntity["behavior"]["subscription"]>["manual"]
      >,
      onPropose: false,
      onRsvp: false,
    },
  },
  permissions: {},
};

/** See `settings-example.jsonc` for full documentation */
export const PublicSettingsPattern = Match.ObjectIncluding({
  /** @default "Hmmm" */
  siteName: String,

  /**
   * The text top left at the logo
   * @default ""
   */
  siteStage: String,

  /**
   * Shows a banner saying that this is only for testing
   * @default false
   */
  testWarning: Boolean,

  /**
   * The logo in the top left corner. Can be a logo from the `/public/logo/*` folder,
   * from our s3 file storage (must start with the "publicUrlBase" setting) or
   * a base64 encoded string.
   */
  headerLogo: { src: String, alt: LocalizedValuePattern },

  /**
   * The logo in the top left corner from the `/kiosk/events/` page. Can be a logo
   * from the `/public/logo/*` folder, from our s3 file storage (must start with
   * the "publicUrlBase" setting) or a base64 encoded string.
   */
  headerLogoKiosk: { src: String, alt: LocalizedValuePattern },

  /** The default image used for avatars (color is changed using the CSS filter 'hue-rotate'). */
  avatarLogo: { src: String, alt: LocalizedValuePattern },

  /**
   * The image to be shown in social media. Can be a logo from the `/public/logo/*` folder or
   * from our s3 file storage (must start with the `"publicUrlBase"` setting).
   */
  ogLogo: { src: String },

  /**
   * NOTE: Temporarily, until openki.net and the theme are ready to define it more generally.
   */
  rummageLogoBig: { src: String },
  rummageLogoSmall: { src: String },
  rummageLogoLink: String,

  /**
   * Can be a logo from the `/private/*` folder, from our s3 file storage (must
   * start with the `"publicUrlBase"` setting) or a base64 encoded string.
   */
  emailLogo: String,

  /** Theming the ui */
  theme: {
    /** @default #38829c */
    brand: String,
  },

  /** IDs of the tenants that should be displayed publicly, choose at least one */
  publicTenants: [String],

  regionSelection: {
    /*
     * The minimum number of regions displayed in the Regions selection.
     * @default 5
     */
    minNumber: Number,
    /*
     * A link to a page that explains regions, if not set then none link is shown.
     * The value can be a string or a object with key & values for every language
     * eg. `{ "en": "...", "de": "...", ... }`
     */
    aboutLink: Match.Maybe(LocalizedValuePattern),
  },

  /**
   * A link to a page that give instructions how to translate.
   * @default "https://gitlab.com/Openki/Openki/-/wikis/translation"
   * Note: This setting can be a string or a object with key & values for every language
   * eg. `{ "en": "...", "de": "...", ... }`
   */
  i18nHelpLink: Match.Maybe(LocalizedValuePattern),

  /** Define alternative translation files */
  i18nMapping: Match.Maybe(Match.ObjectIncluding<Record<string, string>>({})),

  matomo: Match.Maybe(
    Match.OneOf(
      {
        /** Path to the matomo js script. */
        jsPath: String,
        /** Path to the matomo php tracker. */
        phpPath: String,
      },
      {
        url: String,
        site: Match.Integer,
        /**
         * Path to the matomo js script, appended to the "url" setting.
         * @default "js/"
         */
        jsPath: String,
        /**
         * Path to the matomo php tracker, appended to the "url" setting.
         * @default "js/"
         */
        phpPath: String,
      },
    ),
  ),

  /**
   * Show only indicative prices (DE: Richtpreise)
   * @default true
   */
  pricePolicyEnabled: Boolean,

  /**
   * Ask user to receive newsletter on account registration.
   * @default true
   */
  askNewsletterConsent: Boolean,

  /**
   * Should a reminder be sent by default or not.
   * @default true
   */
  sendReminderPreset: Boolean,

  feature: {
    /** Toggle visibility of login services */
    login: {
      /** @default true */
      email: Boolean,
      /** @default false */
      google: Boolean,
      /** @default false */
      facebook: Boolean,
      /** @default false */
      github: Boolean,
      /** @default false */
      c3: Boolean,
    },

    /**
     * Allow user without password.
     * @default false
     */
    visitorUser: Boolean,

    /**
     * Allow rsvp with +1 / for two seats.
     * @default false
     */
    rsvpWithCompanions: Boolean,

    /**
     * Allow to edit whether to remind or not.
     * @default true
     */
    sendReminderIsEditable: Boolean,

    /**
     * Show a "empty" group box to propose a new group.
     * @default true
     */
    proposeGroupBox: Boolean,

    /**
     * Disable the creation of 2dSphere indexes for db entities, this allow to
     * save non geo location in db, used for CustomMapConfig.
     * @default false
     */
    disable2dSphereForLocations: Boolean,

    /**
     * Which social media buttons should be displayed, when web share api is not
     * supported from the browser.
     */
    socialMediaButtons: [
      StringEnum(
        "bluesky",
        "facebook",
        "fediverse",
        "hackernews",
        "linkedin",
        "mastodon",
        "odnoklassniki",
        "pinterest",
        "pocket",
        "reddit",
        "teams",
        "telegram",
        "tumblr",
        "twitter",
        "viber",
        "vkontakte",
        "whatsapp",
        "copy-url",
        "email",
      ),
    ],
  },

  nav: {
    /**
     * Target link when clicking on the logo
     * @default "/"
     */
    brandLink: String,

    /**
     * Show/hide find/search item in navbar
     * @default true
     */
    search: Boolean,

    /**
     * Show/hide propose item in navbar
     * @default true
     */
    proposeGroup: Boolean,

    /**
     * Show/hide calendar item in navbar
     * @default true
     */
    calendar: Boolean,

    /** @default [] */
    customEntries: [
      {
        link: String,
        /** icon from fontawesome free */
        icon: String,
        /**
         * The text from the link.
         * The value can be a translation key from i18next defined in code, a string or a object
         * with key & values for every language eg. `{ "en": "Edit", "de": "Bearbeiten", ... }`
         */
        text: Match.Maybe(LocalizedValuePattern),

        /**
         * Text from the link. The value is a translation key from i18next it must be
         * defined in code
         * @deprecated use `text` instead (May 2026)
         */
        key: Match.Maybe(Deprecated(String, 'use "text" field instead')),
      },
    ],
  },

  /**
   * Standard for all regions, can be overwritten if the "dashboard" property is
   * set in the region, if not set, the ‘find’ page is displayed
   * @default undefined
   */
  regionDashboardDefault: Match.Maybe([
    {
      /**
       * The entity to show: "group", "groupWithoutPropose", "event", "organization",
       * "eventsMap", "propose" are supported
       */
      entity: StringEnum(
        "group",
        "groupWithoutPropose",
        "event",
        "organization",
        "eventsMap",
        "propose",
      ),
      /**
       * Title to display over the row. The value can be a translation key from
       * i18next defined in code, a string or a object with key & values for
       * every language eg. `{ "en": "...", "de": "...", ... }`
       */
      title: Match.Maybe(LocalizedValuePattern),
      /**
       * Query how the data should be filtered and sorted, all options and filters
       * can be found in the wiki, can be an empty string "". The entities are
       * filtered by region.
       */
      query: Match.Maybe(String),
      /** Overwrite the standard showAll button (Optional) */
      showAll: Match.Maybe({
        /** The target to which the button links. */
        link: Match.Maybe(String),
        /**
         * The text to display. The value can be a translation key from i18next
         * defined in code, a string or a object with key & values for every language
         * eg. `{ "en": "...", "de": "...", ... }`
         */
        text: Match.Maybe(LocalizedValuePattern),
      }),
    },
  ]),

  /**
   * Standard for all organizations, can be overwritten if the "dashboard" property
   * is set in the organization, if not set, the "find" page is displayed.
   * @default undefined
   */
  organizationDashboardDefault: Match.Maybe([
    {
      /**
       * The entity to show: "group", "groupWithoutPropose", "event", "organization",
       * "eventsMap", "propose" are supported
       */
      entity: StringEnum(
        "group",
        "groupWithoutPropose",
        "event",
        "organization",
        "eventsMap",
        "propose",
      ),
      /**
       * Title to display over the row. The value can be a translation key from i18next defined
       * in code, a string or a object with key & values for every language
       * eg. `{ "en": "...", "de": "...", ... }`
       */
      title: Match.Maybe(LocalizedValuePattern),
      /**
       * Query how the data should be filtered and sorted, all options and filters can be found in
       * the wiki, can be an empty string "". The entities are filtered by region and group.
       */
      query: Match.Maybe(String),
      /** Overwrite the standard showAll button (optional) */
      showAll: Match.Maybe({
        /** The target to which the button links. */
        link: Match.Maybe(String),
        /**
         * The text to display. The value can be a translation key from i18next defined in code,
         * a string or a object with key & values for every language
         * eg. `{ "en": "...", "de": "...", ... }`
         */
        text: Match.Maybe(LocalizedValuePattern),
      }),
    },
  ]),
  /**
   * Default roles for all regions which can be overwritten per region via the `Region.roles` property
   *
   * Note: If these settings are changed, they take effect immediately for all roles in the groups;
   * the only exception is the `editGroup` permission, which does not take effect until the next
   * denormalization. See: `updateDbCacheSchedule` setting
   *
   * Please don't hesitate to contact us if you need help or more information: support[at]openki.net
   */
  defaultRoles: [RoleEntityPattern],

  /**
   * Templates for the role selection shown when a new group is created. Each template has a
   * name and description (both localized) and a list of roles (predefined and/or custom roles)
   * that the group gets when the template is chosen.
   * These are the defaults for all regions and can be overwritten per region via the
   * `Region.groupTemplates` property.
   * If no templates are configured, the role selection is shown directly.
   * @default []
   */
  groupTemplates: Match.Maybe([GroupTemplatePattern]),

  /** @default [] */
  footerLinks: [
    {
      link: String,
      /**
       * The text from the link.
       * The value can be a translation key from i18next defined in code, a string or a object
       * with key & values for every language eg. `{ "en": "Edit", "de": "Bearbeiten", ... }`
       */
      text: Match.Maybe(LocalizedValuePattern),
      /**
       * Text that is shown on hover the link.
       * The value can be a translation key from i18next defined in code, a string or a object
       * with key & values for every language eg. `{ "en": "Edit", "de": "Bearbeiten", ... }`
       */
      title: Match.Maybe(LocalizedValuePattern),

      /**
       * Text from the link. The value is a translation key from i18next it must be
       * defined in code
       * @deprecated use `text` field instead (May 2026)
       */
      key: Match.Maybe(Deprecated(String, 'use "text" field instead')),
      /**
       * text that is shown on hover the link
       * @deprecated use `title` field instead (May 2026)
       */
      title_key: Match.Maybe(Deprecated(String, 'use "title" field instead')),
    },
  ],

  /*
   * Text displayed in the registration form to link to the Privacy Policy and Terms and
   * Conditions. Can be markdown.
   * @default undefined (not shown).
   * Note: This setting can be a string or a object with key & values for every language
   * eg. `{ "en": "...", "de": "...", ... }`
   */
  dataProtectionLaw: Match.Maybe(LocalizedValuePattern),

  /**
   * This setting can be a string or a object with key & values for every language
   * eg. `{ "en": "...", "de": "...", ... }`
   * @default "/info/faq"
   */
  faqLink: LocalizedValuePattern,

  /**
   * This setting can be a string or a object with key & values for every language
   * eg. `{ "en": "...", "de": "...", ... }`
   * @default {
                en: "/info/faq#why-cant-i-charge-a-fixed-fee-as-a-mentor"
              }
   */
  pricePolicyLink: LocalizedValuePattern,

  /**
   * This setting can be a string or a object with key & values for every language
   * eg. `{ "en": "...", "de": "...", ... }`
   * @default {
                en: "https://about.openki.net/wp-content/uploads/2019/05/How-to-organize-my-first-Openki-course.pdf",
                de: "https://about.openki.net/wp-content/uploads/2019/05/Wie-organisiere-ich-ein-Openki-Treffen.pdf",
              }
   */
  groupGuideLink: LocalizedValuePattern,

  /**
   * This setting can be a string or a object with key & values for every language
   * eg. `{ "en": "...", "de": "...", ... }`
   * @default "https://about.openki.net"
   */
  aboutLink: LocalizedValuePattern,

  /**
   * Contribution to the platform. A admin can set in the userprofile that a user has contributed.
   * This shows a icon next to the username. Remove this setting to disable this feature.
   */
  contribution: Match.Maybe({
    icon: String,
    /** forbidden chars in username */
    forbiddenChars: [String],
    /**
     * This setting can be a string or a object with key & values for every language
     * eg. `{ "en": "...", "de": "...", ... }`
     */
    link: LocalizedValuePattern,
  }) as Match.Matcher<{
    icon: string;
    forbiddenChars: string[];
    link: LocalizedValue;
  }>,

  /**
   * Max characters allowed for the description-field of groups.
   * @default 15000
   */
  groupDescriptionMax: Match.Maybe(Number),

  /**
   * Max characters allowed for the description-field of events.
   * @default 15000
   */
  eventDescriptionMax: Match.Maybe(Number),

  /**
   * Categories for groups, main and/or sub categories
   * @default {}
   */
  categories: Record([String]),

  /** file storage */
  s3: {
    publicUrlBase: String,
  },
});

export type PublicSettings = Type<typeof PublicSettingsPattern>;

const defaults = {
  siteName: "Hmmm",
  siteStage: "",
  testWarning: false,
  headerLogo: { src: "", alt: "" },
  headerLogoKiosk: { src: "", alt: "" },
  avatarLogo: { src: "", alt: "" },
  ogLogo: { src: "openki_logo_2018.png" },
  rummageLogoBig: { src: "" },
  rummageLogoSmall: { src: "" },
  rummageLogoLink: "",
  theme: {
    brand: "#38829c",
  },
  publicTenants: [] as string[],
  regionSelection: { minNumber: 5, aboutLink: "" },
  i18nHelpLink: "https://gitlab.com/Openki/Openki/-/wikis/translation",
  matomo: {
    jsPath: "js/",
    phpPath: "js/",
  },
  pricePolicyEnabled: true,
  askNewsletterConsent: true,
  sendReminderPreset: true,
  feature: {
    login: { email: true, google: false, facebook: false, github: false, c3: false },
    visitorUser: false,
    rsvpWithCompanions: false,
    sendReminderIsEditable: true,
    proposeGroupBox: true,
    disable2dSphereForLocations: false,
    socialMediaButtons: [
      "bluesky",
      "facebook",
      "fediverse",
      "hackernews",
      "linkedin",
      "mastodon",
      "odnoklassniki",
      "pinterest",
      "pocket",
      "reddit",
      "teams",
      "telegram",
      "tumblr",
      "twitter",
      "viber",
      "vkontakte",
      "whatsapp",
      "copy-url",
      "email",
    ],
  },
  nav: {
    brandLink: "/",
    search: true,
    proposeGroup: true,
    calendar: true,
    customEntries: [] as { link: string; icon: string; key?: string; text?: string }[],
  },
  footerLinks: [] as { link: string; key?: string; title_key?: string; text?: string }[],
  faqLink: "/info/faq",
  pricePolicyLink: {
    en: "/info/faq#why-cant-i-charge-a-fixed-fee-as-a-mentor",
  },
  groupGuideLink: {
    en: "https://about.openki.net/wp-content/uploads/2019/05/How-to-organize-my-first-Openki-course.pdf",
    de: "https://about.openki.net/wp-content/uploads/2019/05/Wie-organisiere-ich-ein-Openki-Treffen.pdf",
  },
  aboutLink: "https://about.openki.net",
  groupDescriptionMax: 15000,
  eventDescriptionMax: 15000,
  categories: {},
};

const rawPublicSettings = Meteor.settings.public as PublicSettings;

const publicSettings = merge(defaults, Meteor.settings.public) as PublicSettings;

// separate merge of matomo to make jsPath and phpPath optional
publicSettings.matomo = { ...defaults.matomo, ...rawPublicSettings.matomo };

// override default from socialMediaButtons
publicSettings.feature.socialMediaButtons =
  rawPublicSettings.feature.socialMediaButtons ?? defaults.feature.socialMediaButtons;

publicSettings.defaultRoles =
  // set default value for undefined props
  // oxlint-disable-next-line no-map-spread
  (rawPublicSettings.defaultRoles ?? []).map((role: RoleEntity) => merge(RoleEntityDefault, role));

publicSettings.groupTemplates = (rawPublicSettings.groupTemplates ?? []) as unknown as NonNullable<
  PublicSettings["groupTemplates"]
>;

/**
 * Get access to some settings from the `Meteor.settings.public` enriched with default values.
 */
export const PublicSettings = publicSettings as PublicSettings;
