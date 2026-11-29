class RateLimiter {
    constructor(limit, windowMs, clock = () => Date.now()) {
        this.limit = limit;
        this.windowMs = windowMs;
        this.clock = clock;
        this.users = new Map();
    }

    allowRequest(userId) {
        if (!this.users.has(userId)) {
            this.users.set(userId, {
                timestamps: [],
                head: 0
            });
        }

        const now = this.clock();
        const cutOffWindow = now - this.windowMs;

        let userRequests = this.users.get(userId);

        // 1. Expiration cleanup
        while (
            userRequests.head < userRequests.timestamps.length &&
            userRequests.timestamps[userRequests.head] <= cutOffWindow
        ) {
            userRequests.head++;
        }

        // 2. Compaction
        if (
            userRequests.head >= 100 &&
            userRequests.head * 2 >= userRequests.timestamps.length
        ) {
            userRequests.timestamps = userRequests.timestamps.slice(userRequests.head);

            userRequests.head = 0;
        }

        // 3. Calculate active requests AFTER cleanup
        const activeRequests = userRequests.timestamps.length - userRequests.head;

        // 4. Enforce limit
        if (activeRequests >= this.limit) {
            return false;
        }

        // 5. Record allowed request
        userRequests.timestamps.push(now);

        return true;
    }
}

const limiter = new RateLimiter(
    3,
    10000,
    () => now
);

let now = 1000;

console.log(limiter.allowRequest("user-1")); // true
console.log(limiter.allowRequest("user-1")); // true

now = 2000;
console.log(limiter.allowRequest("user-1")); // true

now = 3000;
console.log(limiter.allowRequest("user-1")); // false

now = 11000;
console.log(limiter.allowRequest("user-1")); // true