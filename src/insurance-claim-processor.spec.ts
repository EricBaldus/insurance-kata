import {Claim, ClaimExplanationCode, submitClaim} from "./insurance-claim-processor";

describe('insurance-claim-processor', () => {
  it('should have working test', () => {
    expect(2).toBe(2);
  });

  describe('incidentDate', () => {
    it('should reject claim if policy is inactive on incident date', () => {
      const claim: Claim = {
        policyId: 'POL123',
        incidentType: 'fire',
        incidentDate: new Date('1985-06-15'),
        amountClaimed: 3000,
      };

      const claimEvaluation = submitClaim(claim);

      expect(claimEvaluation.approved).toBe(false);
      expect(claimEvaluation.reasonCode).toBe(ClaimExplanationCode.PolicyInactive);
    });

    it('should approve claim if policy is active on incident date', () => {
      const claim: Claim = {
        policyId: 'POL123',
        incidentType: 'fire',
        incidentDate: new Date('2023-06-15'),
        amountClaimed: 3000,
      };

      const claimEvaluation = submitClaim(claim);

      expect(claimEvaluation.approved).toBe(true);
      expect(claimEvaluation.reasonCode).toBe(ClaimExplanationCode.Approved);
    });
  });

  describe.skip('incidentType', () => {
    it('should reject claim if incidentType is not covered by policy', () => {
      const claim: Claim = {
        policyId: 'POL123',
        incidentType: 'water damage',
        incidentDate: new Date('1985-06-15'),
        amountClaimed: 3000,
      };

      const claimEvaluation = submitClaim(claim);

      expect(claimEvaluation.approved).toBe(false);
      expect(claimEvaluation.reasonCode).toBe(ClaimExplanationCode.NotCovered);
    });
  });

  it('should throw an error if claim submitted with invalid policy id', () => {
    const claim: Claim = {
      policyId: 'NoPol321',
      incidentType: 'fire',
      incidentDate: new Date('2023-06-15'),
      amountClaimed: 3000,
    };

    expect(() => submitClaim(claim)).toThrow('Invalid policy id');
  });
});
