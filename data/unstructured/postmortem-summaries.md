# Postmortem Summaries (Sample)

## PM-2026-05-01
Incident INC-1001 was caused by expired OAuth tokens that were not rotated after a security policy update.
Action items:
- automate token rotation reminders;
- add pre-expiry alerting in monitoring.

## PM-2026-05-06
Incident INC-1006 occurred when threat enrichment service timed out and CASB decisions were made with partial context.
Action items:
- add circuit-breaker fallback;
- route partial-context decisions to review queue.

## PM-2026-05-08
Incident INC-1008 resulted from webhook signature mismatch after integration secret rollover.
Action items:
- add dual-secret validation window;
- run integration smoke tests after key rotation.
