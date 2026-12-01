/**
 * Barrel file. Re-exports services so imports can use `@app/services`.
 *
 * Layering (top = UI, bottom = HTTP):
 *   Components (dashboard, list, form, detail)
 *        ↓ inject
 *   Feature services
 *        ↓ inject
 *   ApiService (HTTP + environment.apiUrl)
 *        ↓ HttpClient + interceptors
 *   service (Java backend)
 *
 */

// Core infrastructure
export { ApiService } from './api.service';

// Feature / domain services
export { WordService } from './words.service';
