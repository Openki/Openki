// file://./../../../imports/ui/pages/group-details/index.tsx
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
    cy.visitOpenki("/group/623062d6cf", { username: "31337" });
    cy.get(".discussion-conversation:nth-child(4) .discussion-delete-btn").click();
    cy.get(".discussion-conversation:nth-child(4) button.discussion-delete-comment").click();
    cy.get("#discussion button:nth-child(5)").should("have.text", "Show all 8 comments");
    cy.get("#discussion > button:nth-child(1)").click();
    cy.get("#discussion div.richtext").click();
    cy.get("#discussion div.richtext").type("back");
    cy.get("#discussion button.discussion-save-btn").click();
  });

  it("should be able to write to all users", () => {
    cy.visitOpenki("/group/623062d6cf", { username: "31337" });
    cy.get("#discussion button.page-component-btn").click();
    cy.get("#discussion-post-edit-notify-all").check();
    cy.get("#discussion-post-edit-notify-all").should("be.checked");
  });

  it("should be able to make other users team members", () => {
    cy.visitOpenki("/group/623062d6cf", { username: "31337" });
    cy.get('[data-test="group-details"] .group-members .add-to-role-btn').should("be.visible");
    cy.get('[data-test="group-details"] .group-members .add-to-role-btn').click();
    cy.get('[data-test="group-details"] .group-members .group-member:nth-child(2) .role-short').should(
      "include.text",
      "team",
    );
    cy.get(
      '[data-test="group-details"] .group-members .group-member:nth-child(2) button[aria-label="Remove as team"]',
    ).click();
    cy.get('[data-test="group-details"] .group-members ul.show button.btn').click();
  });
});
