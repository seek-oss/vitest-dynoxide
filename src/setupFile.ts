import { start } from 'dynoxide';
import { afterAll, vi } from 'vitest';

// Start a fresh in-memory `dynoxide` instance per test file instead of sharing
// one DynamoDB Local instance across the whole run. This keeps test files
// isolated without needing Docker.
const dynoxide = await start({ schema: 'vitest-dynoxide.schemas.json' });

afterAll(() => dynoxide.stop());

vi.stubEnv('DYNAMODB_ENDPOINT', dynoxide.endpoint);
vi.stubEnv('AWS_ENDPOINT_URL_DYNAMODB', dynoxide.endpoint);
vi.stubEnv('AWS_ENDPOINT_URL_DYNAMODB_STREAMS', dynoxide.endpoint);
// `true` in the environment or shared config would send requests to AWS.
vi.stubEnv('AWS_IGNORE_CONFIGURED_ENDPOINT_URLS', 'false');
vi.stubEnv('AWS_REGION', 'local');
vi.stubEnv('AWS_ACCESS_KEY_ID', 'local');
vi.stubEnv('AWS_SECRET_ACCESS_KEY', 'local');
vi.stubEnv('AWS_SESSION_TOKEN', undefined);
