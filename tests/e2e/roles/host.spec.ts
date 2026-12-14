// file://./../../../imports/ui/pages/group-details/index.tsx
//
// Tests for the "host" custom role.
// Relevant settings (settings.json -> public.defaultRoles -> id: "host"):
//   appearance.proposal: true  -> role appears as "proposed only" in the member list
//   appearance.filter: true    -> role appears in the role filter on the search view

describe("host role", () => {
  it("should be displayed as proposal", () => {
    cy.visitOpenki("/group/49eb8ffca7/");
    cy.get('[data-test="group-details"] div.group-member-role').should('have.class', 'is-proposal');
  });

  it("should be displayed in filter", () => {
    cy.visitOpenki("/search", { region: "9JyFCoKWkxnf8LWPh" });
    cy.get("#groups-filter").click();
    cy.get("#groups-filter-role-host").should("be.visible");
  });
});
