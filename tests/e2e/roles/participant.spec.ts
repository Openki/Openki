// file://./../../../imports/ui/pages/groups-create/index.tsx
//
// Tests for the "participant" custom role.
// Relevant settings (settings.json -> public.defaultRoles -> id: "participant"):
//   behavior.preset: true -> role is always added to the group on creation

describe("participant role", () => {
  beforeEach(() => {
    cy.visitOpenki("/groups/propose", { username: "Seee" });
  });
  it("should be added on group creation", () => {
    cy.get("#group-edit-title").click();
    cy.get("#group-edit-title").type("My own new group");
    cy.get("#groups-edit-save").click();
    cy.get(
      '#subscribe button[aria-controls$="role-enrolled-participant-predefined-content"]',
    ).should("include.text", "You are interested");
    cy.get("#group-details-confirm-delete").click();
    cy.get("#group-details-confirm-dialog-delete").click();
  });
});
