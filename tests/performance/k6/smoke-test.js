import http from 'k6/http';
import { check, sleep } from 'k6';

const BASE_URL = __ENV.BASE_URL || 'http://localhost:8083';
const SIMULATE_FAILURE = __ENV.SIMULATE_K6_FAILURE === 'true';

export const options = {
    vus: 1,
    duration: '30s',

    thresholds: {
        http_req_failed: ['rate<0.01'],
        http_req_duration: [SIMULATE_FAILURE ? 'p(95)<0' : 'p(95)<500'],
        checks: ['rate==1.0'],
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