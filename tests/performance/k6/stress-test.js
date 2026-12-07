
import http from 'k6/http';
import { check, sleep } from 'k6';

const BASE_URL = __ENV.BASE_URL || 'http://localhost:8083';

export const options = {
    stages: [
        { duration: '1m', target: 20 },
        { duration: '1m', target: 20 },

        { duration: '1m', target: 50 },
        { duration: '1m', target: 50 },

        { duration: '1m', target: 100 },
        { duration: '1m', target: 100 },

        { duration: '1m', target: 200 },
        { duration: '2m', target: 200 },

        { duration: '2m', target: 0 },
    ],

    thresholds: {
        http_req_failed: ['rate<0.05'],
        http_req_duration: [
            'p(95)<1000',
            'p(99)<2000',
        ],
        checks: ['rate>0.95'],
    },
};

export default function () {
    const response = http.get(
        `${BASE_URL}/api/products`,
        { timeout: '10s' }
    );

    check(response, {
        'status is 200': (r) => r.status === 200,
        'response is a JSON array': (r) => {
            try {
                return Array.isArray(r.json());
            } catch {
                return false;
            }
        },
    });

    sleep(1);
}
