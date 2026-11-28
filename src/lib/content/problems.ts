export interface ProblemDossier {
  id: string;
  title: string;
  domain: 'Distributed Systems' | 'Offensive Security' | 'High Concurrency' | 'Cloud Architecture';
  difficulty: 'Intermediate' | 'Senior' | 'Staff+';
  summary: string;
  impactStatement: string;
  symptoms: string[];
  constraints: string[];
  skillsEarned: string[];
  starterContext: string;
  solvedCount: number;
  status: 'Active Incident' | 'Featured Challenge' | 'Proving Ground';
}

export const problemStatements: ProblemDossier[] = [
  {
    id: 'PROB-101',
    title: 'Cache Stampede Under Flash Crowd Invalidation',
    domain: 'Distributed Systems',
    difficulty: 'Senior',
    status: 'Featured Challenge',
    summary:
      'A top-tier e-commerce checkout page crashes when a single popular product key expires simultaneously across 40 edge nodes, triggering 120,000 DB queries per second.',
    impactStatement:
      'Downstream primary PostgreSQL CPU spikes to 100%, causing cascading connection timeouts across all payment and checkout gateways.',
    symptoms: [
      'p99 latency jumps from 24ms to 6,800ms within 400ms of key TTL expiration',
      'PostgreSQL connection pool exhausted (500 max connections saturated)',
      'Thread pool starvation across all 16 API gateway pods'
    ],
    constraints: [
      'Must maintain real-time inventory count without stale overselling',
      'No more than 1 DB query per expired key during invalidation spikes',
      'Memory budget capped at 128MB per edge proxy node'
    ],
    skillsEarned: [
      'Probabilistic Early Invalidation (XFetch)',
      'Singleflight / Mutex Locking at Cache Layer',
      'Two-Tier Cache Topologies (L1 In-Memory + L2 Redis Cluster)'
    ],
    starterContext:
      'You are given a simulated Go/Node.js edge service under 50,000 concurrent RPS. Implement the locking and recomputation layer to achieve zero DB spikes.',
    solvedCount: 1420
  },
  {
    id: 'PROB-102',
    title: 'Side-Channel Timing Leak in Multi-Tenant HMAC Verification',
    domain: 'Offensive Security',
    difficulty: 'Senior',
    status: 'Active Incident',
    summary:
      'A custom signature verification function in a webhook receiver leaks secret cryptographic bytes byte-by-byte through CPU branch misprediction timing differences.',
    impactStatement:
      'An external adversary reconstructs signing secrets over 100,000 network samples and forges arbitrary tenant administrative requests.',
    symptoms: [
      'Significant timing delta (380ns variance) between character mismatches at index 0 vs index 15',
      'Successful unauthorized tenant impersonation detected in audit logs without token breaches',
      'Constant-time comparison failure in byte equality loops'
    ],
    constraints: [
      'Must execute in < 2ms per request without degrading webhook throughput',
      'Zero external C-binding dependencies; pure standard library runtime',
      'Resistant to network jitter averaging attacks'
    ],
    skillsEarned: [
      'Constant-Time Cryptographic Verification (`crypto.timingSafeEqual`)',
      'Adversarial Statistical Analysis & Variance Sampling',
      'Defensive Secret Rotation & Ephemeral Signature Epilogues'
    ],
    starterContext:
      'Inspect the flawed authentication kernel, build the statistical timing exploit harness, then implement the hardened constant-time guard.',
    solvedCount: 890
  },
  {
    id: 'PROB-103',
    title: 'Thread Pool Exhaustion in WebSocket Relay During Mass Reconnect',
    domain: 'High Concurrency',
    difficulty: 'Intermediate',
    status: 'Proving Ground',
    summary:
      'A momentary network blip in an AWS availability zone causes 250,000 mobile clients to reconnect within a 5-second window, freezing the message broker.',
    impactStatement:
      'Complete loss of real-time messaging telemetry for 18 minutes; garbage collector lockup from 2GB/s allocation thrashing.',
    symptoms: [
      'Goroutine / Thread count explodes from 4,000 to 280,000 within 3 seconds',
      'Epoll / Kqueue loop starving IO events due to unbounded lock contention',
      'TCP buffer backpressure stalling outbound packet serialization'
    ],
    constraints: [
      'Gracefully handle 500,000 concurrent socket handshakes with jittered backoff',
      'Zero message drops for priority operational alerts',
      'Total heap usage must remain bounded under 1.5GB'
    ],
    skillsEarned: [
      'Full-Jitter Exponential Backoff Algorithmic Design',
      'Zero-Allocation WebSocket Framing',
      'Token Bucket Rate-Limiting & Backpressure Watermarking'
    ],
    starterContext:
      'Triage the crashed WebSocket relay node, configure adaptive connection throttling, and write the load generator to stress-test recovery.',
    solvedCount: 2130
  },
  {
    id: 'PROB-104',
    title: 'Split-Brain Partition Recovery in Raft Consensus Topology',
    domain: 'Distributed Systems',
    difficulty: 'Staff+',
    status: 'Featured Challenge',
    summary:
      'A cross-region fiber link drops between us-east and eu-central, isolating the Raft leader while 2 minority nodes reject heartbeats and trigger runaway election cycles.',
    impactStatement:
      'Inconsistent state machine commits lead to double-spending across distributed account balances.',
    symptoms: [
      'Term numbers inflating rapidly (> 200 terms/minute) on partitioned subnets',
      'Uncommitted log entries overwriting valid state records upon partition heal',
      'Linearizable reads failing with stale quorum acknowledgments'
    ],
    constraints: [
      'Strict adherence to Raft consensus specification',
      'Zero silent state corruption during network partition reconciliation',
      'Automatic failover resolution in < 1,200ms once connectivity resumes'
    ],
    skillsEarned: [
      'Quorum Intersection & Leader Lease Verification',
      'Log Compaction & Snapshot State Sync',
      'Jepsen-Style Chaos Testing & Fault Injection'
    ],
    starterContext:
      'Step into the consensus simulator, simulate arbitrary network dropouts, and engineer the quorum guard preventing split-brain writes.',
    solvedCount: 460
  },
  {
    id: 'PROB-105',
    title: 'SSRF & Cloud Metadata Ingestion in Asynchronous Webhook Pipeline',
    domain: 'Offensive Security',
    difficulty: 'Senior',
    status: 'Active Incident',
    summary:
      'A user-configurable notification webhook endpoint allows DNS rebinding and internal IP encapsulation to reach the AWS IMDSv2 metadata service (`169.254.169.254`).',
    impactStatement:
      'Attacker extracts IAM role credentials and exfiltrates proprietary customer data from internal S3 buckets.',
    symptoms: [
      'Outbound HTTP egress detected toward loopback (`127.0.0.1`) and cloud link-local addresses',
      'DNS resolution race conditions bypassing naive hostname regex filters',
      'Sensitive internal headers forwarded to external attacker command servers'
    ],
    constraints: [
      'Allow legitimate customer webhooks on arbitrary public domains',
      'Block all private, loopback, link-local, and multicast IPv4/IPv6 ranges',
      'Resistant to Time-of-Check to Time-of-Use (TOCTOU) DNS rebinding'
    ],
    skillsEarned: [
      'Pre-Connection IP Pinning & Custom Dialers',
      'Egress Security Groups & Isolated Worker Subnets',
      'IMDSv2 Hop-Limit Hardening & Principle of Least Privilege'
    ],
    starterContext:
      'Execute a simulated DNS rebinding attack in our test sandbox, then patch the transport layer with socket-level IP validation.',
    solvedCount: 1680
  },
  {
    id: 'PROB-106',
    title: 'Partition Hotspotting & Read-After-Write Consistency in DynamoDB',
    domain: 'Cloud Architecture',
    difficulty: 'Intermediate',
    status: 'Proving Ground',
    summary:
      'A high-volume telemetry pipeline partitions all customer metrics by timestamp `YYYY-MM-DD-HH`, routing 98% of all write throughput to a single physical storage node.',
    impactStatement:
      'DynamoDB throttling exceptions (`ProvisionedThroughputExceededException`) drop 40% of streaming data during business peak hours.',
    symptoms: [
      'Single partition consuming 10,000 WCU while 47 adjacent partitions sit idle at 0 WCU',
      'Write queue backpressure backing up Kafka consumers by 14,000,000 unread records',
      'Secondary index replication lag ballooning to 45 seconds'
    ],
    constraints: [
      'Support write volumes exceeding 60,000 items/sec at uniform cost',
      'Enable sub-second queries by both customer ID and time range',
      'Zero data loss during partition reshuffling'
    ],
    skillsEarned: [
      'Composite Partition Keys & Synthetic Hash Sharding',
      'Scatter-Gather Query Aggregation',
      'Write-Through In-Memory Buffering with Flush Batches'
    ],
    starterContext:
      'Redesign the key schema, implement synthetic salt sharding, and run benchmark loads to verify even partition distribution.',
    solvedCount: 1910
  }
];
