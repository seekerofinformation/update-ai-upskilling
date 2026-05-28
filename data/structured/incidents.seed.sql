INSERT INTO incidents (
  ticket_id,
  created_date,
  category,
  priority,
  assigned_team,
  resolution_time_hours,
  status,
  root_cause
) VALUES
('INC-1001', '2026-05-01', 'Authentication', 'P1', 'IdentityOps', 3, 'Resolved', 'Expired OAuth token not rotated'),
('INC-1002', '2026-05-02', 'Payments', 'P2', 'PaymentsOps', 7, 'Resolved', 'Retry policy misconfiguration'),
('INC-1003', '2026-05-03', 'Network', 'P1', 'PlatformOps', 5, 'Resolved', 'Load balancer health check drift'),
('INC-1004', '2026-05-04', 'Database', 'P2', 'DataOps', 9, 'Resolved', 'Long-running migration lock'),
('INC-1005', '2026-05-05', 'Authentication', 'P3', 'IdentityOps', 12, 'Resolved', 'Incorrect MFA policy mapping'),
('INC-1006', '2026-05-06', 'CASB', 'P1', 'SecurityOps', 4, 'Resolved', 'Threat enrichment endpoint timeout'),
('INC-1007', '2026-05-07', 'Monitoring', 'P3', 'SRE', 6, 'Resolved', 'Alert threshold too sensitive'),
('INC-1008', '2026-05-08', 'Payments', 'P1', 'PaymentsOps', 2, 'Resolved', 'Webhook signature validation failure'),
('INC-1009', '2026-05-09', 'Database', 'P2', 'DataOps', 11, 'Resolved', 'Connection pool saturation'),
('INC-1010', '2026-05-10', 'Network', 'P2', 'PlatformOps', 8, 'Resolved', 'DNS cache inconsistency');
