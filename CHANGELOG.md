# Upcoming

## Highlights

- **Online venues**: Venues can now be online, with a URL instead of a physical address. See wiki.
- **Organization settings views**: All frame and kiosk views are now listed in the organization settings as copyable links, each with a link to the wiki documentation.
- **Menu item renamed**: The "Create" menu item is now called "Propose", with a light bulb icon.
- **Sortable search**: The search page now supports sorting options for groups.
- **Calendar internal events**: Internal events are now hidden by default on the calendar page.

## Fixes

- **Rooms as links**: Rooms that contain a URL are now shown as a link; the room is hidden where it is not useful and not shown in the compact view.
- **Timetable rendering**: Fixed a bug where timetable page could not be found.
- **Link security**: Links in `plainToHtml` now have `rel="nofollow"`.
- **Custom roles**: Removed the `id` from the role definition for custom roles.
- **Embed frame content**: Fixed a bug where the embed frame would unexpectedly switch to a different content. See #2283.
- **Link editing**: Fixed a problem with link editing in the medium editor.
- **About regions**: Fixed missing about regions when there are too few regions to view.

# v0.16.1 - 2026-12-21

## Fixes

- **Test data clearness**: Remove the format in the selforganized conference, rename about region.

# v0.16.0 - 2026-12-18

## Highlights

- **Role permissions**: Roles can now be configured with granular permissions (`editGroup`, `moderateDiscussion`, `notifyAllMembers`, `accessAllChats`, `assignRoles`), letting members take on responsibility without being in the team.
- **Role chats for all roles**: Any role can now have its own group chat, and roles with the `accessAllChats` permission can participate in all role chats.
- **Configurable role subscription**: It is now configurable per role whether subscribing requires manual approval and whether group proposers automatically subscribe to the proposed group.
- **Configurable role notifications**: The email notifications for new members, RSVPs and comments can now be enabled per role instead of always going to the team.
- **Unsubscribe from all via email**: Unsubscribing via an email link now unsubscribes the user from all groups and events.
- **Group templates**: When creating a group, users can now choose the type of group (e.g. course, workshop or project) and the group starts with the roles of the chosen template. Templates are configured with the `groupTemplates` setting and can be overridden per region. See [settings-example.jsonc](settings/settings-example.jsonc) for details.

## Fixes

- **Role shown in history**: The role of a member is now shown in the group history.

## Breaking changes

- **Role settings restructured:** Role fields are now grouped under `appearance`, `behavior` and `permissions`, and the `team` system role is now defined like any other role. Existing deployments with custom role settings need to update their settings file when upgrading. See [settings-example.jsonc](settings/settings-example.jsonc) for the new structure.

# v0.15.3 - 2026-12-14

## Highlights

- **Rename "Find" to "Search"**: The groups entry in the navigation is now called "Search".

## Fixes

- **Emails**: Fixed a bug where emails were not sent anymore due to a broken `juice` import in production.
- **Group history entry no shown**: Fixed a bug where events were not shown in the group history.
- **Hide region tag**: The region tag is now hidden when the displayed region matches the currently selected region.

# v0.15.2 - 2026-12-10

## Fixes

- **Hide "You can contribute" when none role**: Hide "You can contribute" when there is no role the user can subscribe.

# v0.15.1 - 2026-12-10

## Highlights

- **UI improvements**: Changes to make the group compact and detail view more uncluttered.
- **Searchable Custom Roles**: Support searching for custom roles in a group over the search query.
- **Update db cache schedule is configurable**: When the updateDbCacheSchedule should be run is now configurable. This makes it possible to run it when necessary after a manual db change.

# v0.15.0 - 2026-11-26

## Highlights

- **Performance**: Page data now loads faster, making the app feel snappier to use than before.
- **Technical modernization**: Major technical upgrade to enable upcoming improvements.
- **UI improvements**: Changes to make the detail view of a group clearer.

## Fixes

- **Group propose**: Fixed a bug causing an empty page.
- **Rummage page**: Fixed a bug causing an empty group propose dialog.
- **Bug fixes**: Several other bug fixes and improvements.

# v0.14.6 - 2026-11-23

## Highlights

- **Meteor update**: Update meteor to version 3.6.1.

## Fixes

- **Roles removing one removes all**: Fixed a problem when one custom role was removed all other custom roles get removed in the role select.

# v0.14.5 - 2026-11-16

## Highlights

- **Improved image uploads**: Make it easier to upload images for groups and organizations.
- **Rummage page**: Make it easier to know who is signed in, and make it easier to sign out.

## Fixes

- **Group members list**: Add toggle button for members' join comments to make it more intuitive that this is not a chat.
- **Enable login again in rummage page**: Move the account task modal to the top of all layers in the rummage page.

# v0.14.4 - 2026-11-14

## Fixes

- **Group details**: Fixed a bug where updating the group title or description accidentally deleted the group roles.

# v0.14.3 - 2026-11-12

## Fixes

- **Rummage page**: Show linked organizations only once in the select dropdown.
- **Updated translations**: Updated German translations.
- **Testdata**: Demo instances now use stable links to user profiles. ([#2148](https://gitlab.com/Openki/Openki/-/merge_requests/2148))
- **Security updates**: Updated [Node.js](https://nodejs.org/en/blog/vulnerability/november-2026-security-releases) runtime.

# v0.14.2 - 2026-11-11

## Fixes

- **Group chat and direct messages**: Improved text wrapping, preserving the layout even for long words.
- **Improved rummage page**: Keep the panel always open and improve the logo size.

# v0.14.1 - 2026-11-11

## Fixes

- **Group chat message order**: New message now shown on the bottom.
- **Rummage scrolling**: Scrolling is now possible in places where it wasn't possible before.

# v0.14.0 - 2026-11-09

## Highlights

- **Group role chats**: Added an internal chat to each group where the coordination team members can chat with group members with specific roles.
- **New Rummage view layout** — Add design for DO DO DO and make other organizations more visible.

## Fixes

- **Improve memory usage and startup time**: Reduced memory usage and improved server startup time for production environments.

# v0.13.3 - 2026-10-29

## Fixes

- Important security updates: Updated to Meteor 3.5.4 which includes updated of several bundled dependencies.
- Bugfixes.
- Accessibility improvements.

# v0.13.2 - 2026-10-22

## Fixes

- **Improved rummage page for touchscreen usability** — Added spacing to prevent the on-screen keyboard from overlapping content on touchscreens and fixed layout issues caused by long lists of cards.
- **Improved accessibility and keyboard navigation** — Improved keyboard usability across panels, buttons, scroll controls, and organization settings, including fixes for missing accessible labels and keyboard event handlers.

# v0.13.1 - 2026-10-01

## Fixes

- **Rummage view layout improvement** — Limit the size of logo in rummage kiosk view.
- **Updated translations** — Added some German translations.

# v0.13.0 - 2026-10-01

## Highlights

- **Private chat history** — Direct messages now show previous messages in a chat-style layout, making it possible to see the communication history with another user.

# v0.12.1 - 2026-09-29

## Fixes

- **Improved region role setup** — Added the missing region role db migration.
- **Updated translations** — Improved the help text for selecting roles and updated German and Swedish translations.

# v0.12.0 - 2026-09-25

## Highlights

- **Generic roles for groups** — Coordination teams can now create custom roles for groups, allowing formats beyond the existing Mentor and Host roles. Users can subscribe to roles such as Moderator, Recorder or Chef. Can be enabled via the region setting with `allowUserCustomRoleCreation: true`. [#1428](https://gitlab.com/Openki/Openki/-/work_items/1428)
- **Improved spam cleanup** — Deleting a spam user now also removes their comments, with the removal recorded in the log. [#1734](https://gitlab.com/Openki/Openki/-/work_items/1734)
- **Better support for non-Western titles** — Fixed empty slugs for events and groups whose titles use Cyrillic or other non-Western characters. [#1872](https://gitlab.com/Openki/Openki/-/work_items/1872)
- **More robust admin log** — Improved handling of high-load situations that could cause the log view to time out. [#2229](https://gitlab.com/Openki/Openki/-/work_items/2229)
- **Tooltip fixes** — Fixed tooltips becoming stuck or appearing in the wrong position after navigation. [#2434](https://gitlab.com/Openki/Openki/-/work_items/2434)
- **Search stability** — Fixed a bug where searching for “pol” could result in a blank page. [#2517](https://gitlab.com/Openki/Openki/-/work_items/2517)
- **Organization notifications** — Fixed missing email notifications when proposing a new group to an organization. [#2524](https://gitlab.com/Openki/Openki/-/work_items/2524)

## Breaking changes

- **Configuration setting renamed:** As part of the generic roles implementation, the `type` field in the settings has been renamed to `id`. Existing deployments need to update their settings file when upgrading. See [MR !2115](https://gitlab.com/Openki/Openki/-/merge_requests/2115) for details. [#1428](https://gitlab.com/Openki/Openki/-/work_items/1428)
