// file://./../../../imports/ui/pages/group-details/index.tsx
// file://./../../../imports/api/fixtures/group-discussions/data.ts
//
// Tests for the "team" custom role.
// Relevant settings (settings.json -> public.defaultRoles -> id: "team"):
//   behavior.preset: true / subscription.onPropose: true -> creator joins as team
//   behavior.hasChat: true / permissions.accessAllChats: true
//   permissions.moderateDiscussion: true -> can delete posts of other users
//   permissions.notifyAllMembers: true   -> can message all group members
//   permissions.assignRoles: ["team"]    -> can make other users team members

describe("team role", () => {
  it("should be added to the creator on group creation", () => {
    cy.visitOpenki("/groups/propose", { username: "Seee" });
    cy.get("#group-edit-title").click();
    cy.get("#group-edit-title").type("My own new group");
    cy.get("#groups-edit-save").click();
    cy.get('[data-test="group-details"] .bg-user span.role-short').should("have.text", "team");

    cy.get("#group-details-confirm-delete").click();
    cy.get("#group-details-confirm-dialog-delete").click();
  });

  it("should be able to delete messages", () => {
    // Reset the deterministic discussion fixtures of the group so this test is
    // repeatable without resetting the DB (see
    // imports/api/fixtures/group-discussions/data.ts).
    cy.login("greg");
    cy.window({ log: false }).then(async (window) => {
      // Since we have logged in at this point, the window object should have the Meteor and Accounts globals available.
      // @ts-expect-error Don't care about the missing type.
      const token = window.Accounts._storedLoginToken();

      // The group id has to be statically duplicated inside this callback
      // because this function is executed separately without access to the parent scopes.
      // "5dbf3bec62" = groupId for "Elektronik" in region "Learning Region"
      const response = await fetch(`/_test_only/group-discussions/reset/5dbf3bec62`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      if (!response.ok) {
        throw new Error("Failed to reset the group discussions", { cause: response });
      }
    });

    cy.visitOpenki("/group/5dbf3bec62", { username: "LeOnI" });
    // Delete the deterministic fixture comment by Barbie92 (see
    // imports/api/fixtures/group-discussions/data.ts) to exercise the
    // `moderateDiscussion` permission on another user's post.
    cy.getById("discussion-conversation-6bec7b7a24").find(".discussion-delete-btn").click();
    cy.getById("discussion-conversation-6bec7b7a24")
      .find("button.discussion-delete-comment")
      .click();
    cy.getById("discussion-show-all-comments").should("have.text", "Show all 4 comments");
    cy.get("#discussion-write-comment").click();
    cy.get("#discussion div.richtext").click();
    cy.get("#discussion div.richtext").type("back");
    cy.get("#discussion button.discussion-save-btn").click();
  });

  it("should be able to write to all users", () => {
    cy.visitOpenki("/group/5dbf3bec62", { username: "LeOnI" });
    cy.get("#discussion-write-comment").click();
    cy.get("#discussion-post-edit-notify-all").check();
    cy.get("#discussion-post-edit-notify-all").should("be.checked");
  });

  it("should be able to make other users team members", () => {
    cy.visitOpenki("/group/5dbf3bec62", { username: "LeOnI" });

    cy.get(
      '[data-test="group-member-06ec1170e4"] #group-member-06ec1170e4-add-to-team-predefined-btn',
    ).click();
    cy.get('[data-test="group-member-06ec1170e4"] .role-short').should("have.text", "team");
    cy.get(
      '[data-test="group-member-06ec1170e4"] [data-test="member-06ec1170e4-remove-from-team-dropdown"]',
    ).click();
    cy.get(
      '[data-test="group-member-06ec1170e4"] [data-test="member-06ec1170e4-remove-from-team"]',
    ).click();
  });
});
