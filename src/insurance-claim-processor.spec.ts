import {submitClaim} from "./insurance-claim-processor";
import {Claim, ClaimExplanationCode} from "./types";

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

  describe('incidentType', () => {
    it('should reject claim if incidentType is not covered by policy', () => {
      const claim: Claim = {
        policyId: 'POL123',
        incidentType: 'water damage',
        incidentDate: new Date('2023-06-15'),
        amountClaimed: 3000,
      };

      const claimEvaluation = submitClaim(claim);

      expect(claimEvaluation.approved).toBe(false);
      expect(claimEvaluation.reasonCode).toBe(ClaimExplanationCode.NotCovered);
    });

    it('should approve claim if incidentType is covered by policy', () => {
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

  describe('payout', () => {
    it('should pay out amountClaimed - deductible', () => {
      const claim: Claim = {
        policyId: 'POL123',
        incidentType: 'fire',
        incidentDate: new Date('2023-06-15'),
        amountClaimed: 3000,
      };

      const claimEvaluation = submitClaim(claim);

      expect(claimEvaluation.approved).toBe(true);
      expect(claimEvaluation.reasonCode).toBe(ClaimExplanationCode.Approved);
      expect(claimEvaluation.payout).toBe(2500);
    });

    it('should keep payout within coverage limit', () => {
      const claim: Claim = {
        policyId: 'POL123',
        incidentType: 'fire',
        incidentDate: new Date('2023-06-15'),
        amountClaimed: 11000,
      };

      const claimEvaluation = submitClaim(claim);

      expect(claimEvaluation.approved).toBe(true);
      expect(claimEvaluation.reasonCode).toBe(ClaimExplanationCode.Approved);
      expect(claimEvaluation.payout).toBe(10000);
    });

    it('should set ClaimExplanationCode to ZERO_PAYOUT if payout is 0', () => {
      const claim: Claim = {
        policyId: 'POL123',
        incidentType: 'fire',
        incidentDate: new Date('2023-06-15'),
        amountClaimed: 500,
      };

      const claimEvaluation = submitClaim(claim);

      expect(claimEvaluation.approved).toBe(true);
      expect(claimEvaluation.payout).toBe(0);
      expect(claimEvaluation.reasonCode).toBe(ClaimExplanationCode.ZeroPayout);
    });

    it('should set ClaimExplanationCode to ZERO_PAYOUT if payout is 0', () => {
      const claim: Claim = {
        policyId: 'POL123',
        incidentType: 'fire',
        incidentDate: new Date('2023-06-15'),
        amountClaimed: 250,
      };

      const claimEvaluation = submitClaim(claim);

      expect(claimEvaluation.approved).toBe(true);
      expect(claimEvaluation.payout).toBe(-250);
      expect(claimEvaluation.reasonCode).toBe(ClaimExplanationCode.ZeroPayout);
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
