import { start } from 'dynoxide';
import { describe, expect, it, vi } from 'vitest';

import './setupFile.js';

const { stop } = vi.hoisted(() => ({ stop: vi.fn() }));

vi.mock('dynoxide', () => ({
  start: vi.fn(() =>
    Promise.resolve({ endpoint: 'http://127.0.0.1:54321', stop }),
  ),
}));

describe('setupFile', () => {
  it('starts dynoxide against the generated schema file', () => {
    expect(start).toHaveBeenCalledExactlyOnceWith({
      schema: 'vitest-dynoxide.schemas.json',
    });
  });

  it('configures the AWS SDK with the endpoint dynoxide reports', () => {
    expect(process.env).toMatchObject({
      DYNAMODB_ENDPOINT: 'http://127.0.0.1:54321',
      AWS_ENDPOINT_URL_DYNAMODB: 'http://127.0.0.1:54321',
      AWS_ENDPOINT_URL_DYNAMODB_STREAMS: 'http://127.0.0.1:54321',
      AWS_REGION: 'local',
      AWS_ACCESS_KEY_ID: 'local',
      AWS_SECRET_ACCESS_KEY: 'local',
    });
    expect(stop).not.toHaveBeenCalled();
  });
});
