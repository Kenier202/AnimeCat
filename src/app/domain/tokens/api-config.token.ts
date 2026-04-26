import { InjectionToken } from '@angular/core';

// Injectable token for the BFF base URL configuration.
// Using an InjectionToken instead of importing the environment file directly
// allows overriding the URL in tests without touching service code.
export interface ApiConfig {
  baseUrl: string;
  useMocks: boolean;
}

export const API_CONFIG = new InjectionToken<ApiConfig>('API_CONFIG');
