
import http from 'k6/http';
import { check, sleep } from 'k6';

const BASE_URL = __ENV.BASE_URL || 'http://localhost:8083';

export const options = {
    stages: [
        { duration: '30s', target: 5 },
        { duration: '1m', target: 5 },
        { duration: '30s', target: 20 },
        { duration: '2m', target: 20 },
        { duration: '1m', target: 0 },
    ],

    thresholds: {
        http_req_failed: ['rate<0.01'],
        http_req_duration: [
            'p(95)<500',
            'p(99)<1000',
        ],
        checks: ['rate>0.99'],
    },
};

export default function () {
    const response = http.get(`${BASE_URL}/api/products`);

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
