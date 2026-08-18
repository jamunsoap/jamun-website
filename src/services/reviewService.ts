import { fetchApi } from "./apiClient";

export interface ReviewPayload {
  product_id: number;
  user_name: string;
  rating: number;
  comment: string;
}

export interface ReviewResponse {
  id: number;
  user_name: string;
  rating: number;
  comment: string;
  created_at: string;
}

export const reviewService = {
  async getReviewsForProduct(productId: number): Promise<{ success: boolean; reviews: ReviewResponse[]; message?: string }> {
    const res = await fetchApi<{ data: ReviewResponse[] } | ReviewResponse[]>(`/products/${productId}/reviews`);
    if (res.success && res.data) {
      // In Laravel, the resource collection might wrap the array under 'data'
      const data = res.data;
      const reviewsArray = Array.isArray(data) ? data : (data as any).data || [];
      return { success: true, reviews: reviewsArray };
    }
    return { success: false, reviews: [], message: res.message || "Failed to load reviews" };
  },

  async submitReview(payload: ReviewPayload): Promise<{ success: boolean; review?: ReviewResponse; message: string }> {
    const res = await fetchApi<{ success: boolean; message: string; review: ReviewResponse }>("/reviews", {
      method: "POST",
      body: JSON.stringify(payload),
    });

    if (res.success && res.data) {
      return {
        success: true,
        review: res.data.review,
        message: res.data.message || "Review submitted successfully!",
      };
    }

    return {
      success: false,
      message: res.message || "Failed to submit review. Please try again.",
    };
  },
};
