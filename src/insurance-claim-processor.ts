type IncidentType = 'accident' | 'theft' | 'fire' | 'water damage';

export interface Policy {
  policyId: string;
  startDate: Date;
  endDate: Date;
  deductible: number;
  coverageLimit: number;
  coveredIncidents: IncidentType[];
}

export type Claim = {
  policyId: string;
  incidentType: IncidentType;
  incidentDate: Date;
  amountClaimed: number;
}

export enum ClaimExplanationCode {
  Approved = 'APPROVED',
  PolicyInactive = 'POLICY_INACTIVE',
  NotCovered = 'NOT_COVERED',
  ZeroPayout = 'ZERO_PAYOUT',
}

export type ClaimEvaluation = {
  approved: boolean;
  payout: number;
  reasonCode: ClaimExplanationCode;
}

const examplePolicies: Policy[] = [
  {
    policyId: 'POL123',
    startDate: new Date('2023-01-01'),
    endDate: new Date('2024-01-01'),
    deductible: 500,
    coverageLimit: 10000,
    coveredIncidents: ['accident', 'fire'],
  },
  {
    policyId: 'POL456',
    startDate: new Date('2022-06-01'),
    endDate: new Date('2025-06-01'),
    deductible: 250,
    coverageLimit: 50000,
    coveredIncidents: ['accident', 'theft', 'fire', 'water damage'],
  },
];

const DEDUCTIBLE = 500;

export function submitClaim(claim: Claim): ClaimEvaluation {
  const policy = examplePolicies.find(p => p.policyId === claim.policyId);

  if (!policy) {
    throw new Error('Invalid policy id');
  }

  let approved = true;
  let reasonCode = ClaimExplanationCode.Approved;

  const dateCovered = isIncidentDateCovered(claim.incidentDate, policy.startDate, policy.endDate);
  const incidentTypeCovered = isIncidentTypeCovered(claim.incidentType, policy.coveredIncidents);

  if (!dateCovered) {
    return {
      approved: false,
      reasonCode: ClaimExplanationCode.PolicyInactive,
      payout: 0
    }
  }

  if (!incidentTypeCovered) {
    return {
      approved: false,
      reasonCode: ClaimExplanationCode.NotCovered,
      payout: 0
    }
  }

  let payout = claim.amountClaimed - DEDUCTIBLE;
  if (payout > policy.coverageLimit) {
    payout = policy.coverageLimit;
  }

  if (payout <= 0) {
    reasonCode = ClaimExplanationCode.ZeroPayout
  }

  return {
    approved,
    reasonCode,
    payout,
  }
}

function isIncidentDateCovered(incidentDate: Date, policyStartDate: Date, policyEndDate: Date): boolean {
  return incidentDate > policyStartDate && incidentDate < policyEndDate;
}

function isIncidentTypeCovered(incidentType: IncidentType, coveredIncidents: IncidentType[]) {
  return coveredIncidents.includes(incidentType);
}
