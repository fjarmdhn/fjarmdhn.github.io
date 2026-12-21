import * as matchers from '@testing-library/jest-dom/matchers'

// jest-dom's own vitest entry extends a different `expect` instance under Vitest 5,
// so register the matchers on the test run's global `expect` (globals: true).
expect.extend(matchers)
