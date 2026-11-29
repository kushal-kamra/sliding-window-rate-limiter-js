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

        // console.log('userId - ', userId);

        let userRequests = this.users.get(userId);
        let cutOffWindow = this.clock() - this.windowMs;

        // console.log('this.clock() - ', this.clock());
        // console.log('cutOffWindow - ', cutOffWindow);
        const activeRequests = userRequests.timestamps.length - userRequests.head;

        while (userRequests.head < userRequests.timestamps.length
            && userRequests.timestamps[userRequests.head] <= cutOffWindow) {
            
            userRequests.head++;
        }

        if (activeRequests >= this.limit) {
            return false;
        }

        userRequests.timestamps.push(this.clock());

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