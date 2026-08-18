/**
 * 🍇 JAMUN SOAP — API Client Service
 * Configured for Laravel API Backend integration with automatic fallback mock handling.
 */

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || "https://api.jamunsoap.com/api";

export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  message?: string;
  errors?: Record<string, string[]>;
}

export async function fetchApi<T>(
  endpoint: string,
  options?: RequestInit
): Promise<ApiResponse<T>> {
  try {
    const url = `${API_BASE_URL}${endpoint.startsWith("/") ? endpoint : `/${endpoint}`}`;
    const response = await fetch(url, {
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
        ...(options?.headers || {}),
      },
      ...options,
    });

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      return {
        success: false,
        message: errorData.message || `API Error (${response.status})`,
        errors: errorData.errors,
      };
    }

    const data = await response.json();
    return {
      success: true,
      data,
    };
  } catch (error) {
    console.warn(`[API Client] Endpoint ${endpoint} failed or unreachable. Fallback mode active.`, error);
    return {
      success: false,
      message: error instanceof Error ? error.message : "Network error occurred",
    };
  }
}
