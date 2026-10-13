import axios from 'axios';
import {Claim, ClaimExplanationCode} from "../src/types";

const API_URL = process.env.TEST_API_URL || 'http://localhost:3000';

describe('insurance claim processor', () => {
  it('should return greeting', async () => {
    const greetingResponse = await axios.get(`${API_URL}/greeting`);
    expect(greetingResponse.status).toBe(200);
    expect(greetingResponse.data).toEqual('hello world')
  });
  it('should approve claim if policy is active on incident date', async () => {
    const claim: Claim = {
      policyId: 'POL123',
      incidentType: 'fire',
      incidentDate: new Date('2023-06-15'),
      amountClaimed: 3000,
    };

    const submitClaimResponse = await axios.post(`${API_URL}/submitClaim`, claim)
    expect(submitClaimResponse.status).toBe(200);
    expect(submitClaimResponse.data).toEqual(expect.objectContaining({
      approved: true,
      reasonCode: ClaimExplanationCode.Approved
    }));
  });
});
