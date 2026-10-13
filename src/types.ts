export type IncidentType = 'accident' | 'theft' | 'fire' | 'water damage';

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
