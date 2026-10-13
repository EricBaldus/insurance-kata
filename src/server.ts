'use strict';

import express from 'express';
import {Claim, submitClaim} from './insurance-claim-processor';
// import { submitCliaim, Claim } from './insurance-claim-processor'

const app = express();
const port = 3000;

app.use(express.json())

app
  .route('/greeting')
  .get((_req, res) => res.json('hello world'));


app.post('/submitClaim', (req, res) => {
  try {
    const claim: Claim = {
      ...req.body,
      incidentDate: new Date(req.body.incidentDate),
    };
    const result = submitClaim(claim);
    res.json(result
    );
  } catch (err) {
    res.status(400).json({ error: (err as Error).message });
  }
});

app.listen(port);

console.log('Employees API server started on port ' + port);
