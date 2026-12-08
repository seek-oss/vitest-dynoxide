---
'vitest-dynoxide': minor
---

Start `dynoxide` with its programmatic `start()` API

The setup file no longer spawns the binary and parses its log output. A Vitest worker that is killed outright no longer leaves a `dynoxide` process running.

The setup file now also sets `AWS_ENDPOINT_URL_DYNAMODB_STREAMS` so DynamoDB Streams clients reach the local instance, sets `AWS_IGNORE_CONFIGURED_ENDPOINT_URLS` to `false`, and removes `AWS_SESSION_TOKEN`.
