# Playwright API POM Example

This project demonstrates an API automation framework using Playwright Test with TypeScript, following the Service Object Model (POM) for API.

Structure (key files):

- src/api/BaseAPI.ts - shared HTTP methods and validations
- src/api/PostsAPI.ts - service object for /posts endpoints
- src/models/PostModel.ts - Post type
- src/data/postData.json - sample test data (data-driven)
- src/utils/apiHelper.ts - helpers to load env and read JSON
- src/utils/logger.ts - simple logger
- src/schemas/post.schema.ts - JSON schema for post
- src/tests/posts.spec.ts - tests for JSONPlaceholder API
- src/playwright.config.ts - Playwright config (loaded via script)

Setup

1. Install dependencies

```bash
npm install
npx playwright install
```

2. Run tests

```bash
npx playwright test --config=src/playwright.config.ts
# or use npm script
npm test
```

3. Show HTML report

```bash
npx playwright show-report
```

Notes

- Environment is loaded from `.env` and `.env.<env>` files. Set `ENV=dev|staging|prod` to switch.
- Tests are data-driven (reads `src/data/postData.json`).
- Tests exercise GET, POST, PUT, DELETE for JSONPlaceholder and validate status, response time (<2000ms), and JSON schema (AJV).
- Tests run a 5-run stability loop.
