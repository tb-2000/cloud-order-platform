
import http from 'k6/http';
import { check, sleep } from 'k6';

const BASE_URL = __ENV.BASE_URL || 'http://localhost:8083';

export const options = {
    stages: [
        { duration: '30s', target: 5 },
        { duration: '1m', target: 5 },

        { duration: '10s', target: 300 },
        { duration: '1m', target: 300 },

        { duration: '10s', target: 5 },
        { duration: '1m', target: 5 },

        { duration: '30s', target: 0 },
    ],

    thresholds: {
        http_req_failed: ['rate<0.05'],
        http_req_duration: [
            'p(95)<1000',
            'p(99)<3000',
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
