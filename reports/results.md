## Load Test Report – TMIND

### Test Environment
- Application: .NET WebAPI + React
- Host: localhost
- Tool: k6
- Date: ____

---

### Test 1: 200 Concurrent Users
- Avg response time:
- p95 response time:
- Error rate:
- RPS:
- Result: ✅ Stable

---

### Test 2: 500 Concurrent Users
- Avg response time:
- p95 response time:
- Error rate:
- RPS:
- Result: ✅ / ⚠️

---

### Test 3: 1000 Concurrent Users
- Avg response time:
- p95 response time:
- Error rate:
- RPS:
- Result: ⚠️ Degradation

---

### Test 4: 2000 Concurrent Users
- Avg response time:
- p95 response time:
- Error rate:
- RPS:
- Result: ❌ Saturation

---

### Conclusion
- Safe operating capacity: ___ users
- Rate limiting threshold: ___ users
- Recommendation: Implement rate limiting and throttling
