import { apiRequest } from './apiClient';

export function getLatestSensorData() {
  return apiRequest('/test');
}
