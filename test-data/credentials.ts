import { CustomerData } from '../pages/NewCustomerPage';

/**
 * Test credentials & shared test data.
 *
 * In real projects store secrets in environment variables:
 *   process.env.MANAGER_ID ?? ''
 * and add a .env file (gitignored) with dotenv.
 *
 * For this public demo app, hardcoding is fine.
 */

// ── Manager credentials ─────────────────────────────────────────
// Get yours at https://demo.guru99.com/ by entering your email.
export const MANAGER_ID: string       = 'mngr654704'; // ← replace with yours
export const MANAGER_PASSWORD: string = 'YzysetE';    // ← replace with yours

// ── Customer test data ──────────────────────────────────────────
// Typed with the CustomerData interface — TypeScript enforces all fields.
export const TEST_CUSTOMER: CustomerData = {
  name: 'John Playwright',
  gender: 'male',              // must be 'male' | 'female' — TS enforces this
  dob: '1990-01-15',
  address: '123 Test Street',
  city: 'Automation City',
  state: 'Test State',
  pin: '123456',
  mobile: '9876543210',
  email: `testuser_${Date.now()}@example.com`, // dynamic — avoids duplicate email errors
  password: 'Test@1234',
};

// ── Pre-existing IDs for account/deposit tests ──────────────────
// Update these to valid IDs from your demo session.
export const EXISTING_CUSTOMER_ID: string = '68195';
export const EXISTING_ACCOUNT_NO: string  = '134678';
