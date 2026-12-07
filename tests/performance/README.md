# Performance Testing with k6

## Overview

The Cloud Order Platform uses Grafana k6 to evaluate the performance, reliability, and stability of the Product Service under different workload conditions.

## Test Environment

- Java 21 and Spring Boot
- PostgreSQL 17
- Kubernetes (Docker Desktop)
- Prometheus and Grafana
- k6 running locally on Windows
- Kubernetes port forwarding
- Tested endpoint: `GET /api/products`

## Test Scenarios

| Test | Max. VUs | Duration | Purpose |
|---|---:|---:|---|
| Smoke Test | 1 | 30s | Basic functionality |
| Load Test | 20 | 5m | Expected workload |
| Stress Test | 200 | 11m | Increased workload |
| Spike Test | 300 | 4m 20s | Sudden traffic increase |
| Soak Test | 100 | 34m | Sustained workload |

## Performance Results

| Metric | Smoke | Load | Stress | Spike | Soak |
|---|---:|---:|---:|---:|---:|
| HTTP Requests | 28 | 3,693 | 60,053 | 21,750 | 190,336 |
| Avg. Requests/s | 0.93 | 12.28 | 90.88 | 83.59 | 93.28 |
| Avg. Latency (ms) | 74.77 | 20.92 | 37.65 | 8.61 | 8.33 |
| P95 Latency (ms) | 28.12 | 60.58 | 95.07 | 22.86 | 22.17 |
| P99 Latency (ms) | N/A | 283.73 | 203.24 | 45.09 | 53.99 |
| HTTP Error Rate | 0% | 0% | 0% | 0% | 0% |
| Successful Checks | 100% | 100% | 100% | 100% | 100% |
| Result | PASS | PASS | PASS | PASS | PASS |

## Summary

Across the five completed test runs:

- 275,860 successful HTTP requests
- 551,720 successful checks
- Zero failed HTTP requests
- All configured performance thresholds satisfied
- Up to 300 virtual users

## Running the Tests

Start Kubernetes port forwarding:

```bash
kubectl port-forward -n cloud-order service/product-service 8083:8081
```

Execute the desired test:

```bash
k6 run tests/performance/k6/smoke-test.js
k6 run tests/performance/k6/load-test.js
k6 run tests/performance/k6/stress-test.js
k6 run tests/performance/k6/spike-test.js
k6 run tests/performance/k6/soak-test.js
```

The target URL can be overridden:

```bash
k6 run -e BASE_URL=http://localhost:8083 tests/performance/k6/load-test.js
```

## Observability

Prometheus collects application metrics through Spring Boot Actuator and Micrometer. Grafana provides a dedicated Product Service dashboard for monitoring:

- HTTP request throughput
- Response time percentiles
- HTTP error rates
- JVM heap memory
- CPU utilization
- Garbage collection
- Database connection pool
- Kubernetes pod availability and restarts

## Limitations

The tests were conducted in a local Kubernetes environment using port forwarding and a read-only API endpoint. The results are influenced by local hardware, network forwarding, database size, caching, and JVM warm-up.

An initial load test was aborted due to a connection failure and is excluded from the completed test results.

The results do not represent production capacity or establish the maximum throughput of the application. The soak test demonstrates successful request processing over the tested duration but does not rule out long-term resource leaks.

## Future Improvements

- Execute k6 directly inside Kubernetes
- Integrate automated smoke tests into Jenkins
- Add mixed read and write workloads
- Evaluate horizontal scaling
- Configure Prometheus alerting