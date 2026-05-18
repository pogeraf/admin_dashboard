import { delay, http, HttpResponse } from 'msw';
import { MOCK_EVENTS_RESPONSE } from './data/events.mock';

export const handlers = [
  http.get('/api/events', async () => {
    await delay(600);

    return HttpResponse.json(MOCK_EVENTS_RESPONSE);
  }),
];
