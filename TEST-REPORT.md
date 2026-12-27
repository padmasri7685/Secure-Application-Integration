# Test Report

## Test suite
Integration tests are included in `backend/tests/api.test.js` and use Jest + Supertest.

## Run
```bash
cd backend
npm install
npm test
```

## Covered cases
- Health endpoint responds successfully
- Internship records can be retrieved
- Valid application submission succeeds
- Missing/invalid required fields are rejected

## Status
Run the test command locally to generate the current pass/fail result. This report is a test-plan summary, not a claim that tests have already been executed on your machine.
