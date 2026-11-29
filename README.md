# sliding-window-rate-limiter-js
Sliding Window Rate Limiter Implementation in JS

Sliding Window Rate Limiter
Interview simulation · 60 minutes
1. Problem statement
Implement a rate limiter that controls how many requests a user can make within a given time window.

For example, suppose the limit is 3 requests per 10 seconds.

A user makes requests at these timestamps:
Request	Timestamp	Allowed?
1	1000 ms	Yes
2	2000 ms	Yes
3	3000 ms	Yes
4	4000 ms	No
5	11000 ms	Yes

At 11000 ms, the first request is outside the 10-second window, so a new request is allowed.
2. Requirements
Implement this class:
class RateLimiter {
    constructor(limit, windowMs, clock = () => Date.now()) {}

    allowRequest(userId) {}
}


Functional requirements:
1. Each user has an independent rate limit.
2. A user can make at most limit requests within the sliding window.
3. When the limit is reached, subsequent requests are rejected.
4. Once an earlier request falls outside the window, capacity becomes available.
5. The clock must be injectable for deterministic testing.
6. Requests from one user must not affect another user.
Important boundary rule: A request at timestamp t is eligible if its timestamp is greater than t - windowMs. In other words, requests at exactly the cutoff are expired.