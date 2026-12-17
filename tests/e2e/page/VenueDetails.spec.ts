beforeEach(() => {
  cy.visitOpenki("/venue/78096d109a");
});

describe("venue details page", () => {
  it("should be navigable", () => {
    cy.getById("venue-details-header").should("be.visible");
  });
});
