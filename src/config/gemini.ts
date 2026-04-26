// Gemini AI Configuration

/**
 * Gemini Model Options (Updated April 2026):
 * 
 * gemini-2.5-pro (BEST - Most Advanced Stable Model)
 * - Most advanced model for complex tasks
 * - Deep reasoning and coding capabilities
 * - 5 RPM, 100 requests per day (free tier)
 * - Best for financial analysis requiring high accuracy
 * 
 * gemini-3-flash-preview (Latest Gemini 3 - Experimental)
 * - Cutting-edge Gemini 3 features
 * - Faster than Pro, smarter than 2.5 Flash
 * - May have different limits
 * - Good balance of speed and intelligence
 * 
 * gemini-2.5-flash (Stable - Good price-performance)
 * - Best price-performance model
 * - 10 RPM, 250 requests per day (free tier)
 * - Low-latency, high-volume tasks with reasoning
 * 
 * gemini-2.5-flash-lite (Fastest, highest free tier limits)
 * - 15 RPM, 1,000 requests per day (free tier)
 * - Best for high-volume applications
 * - Lower cost, faster responses
 * 
 * Note: gemini-1.5-flash and gemini-3-pro-preview are deprecated
 */

export const GEMINI_CONFIG = {
  // Default model for analysis - using best available for accuracy
  ANALYSIS_MODEL: 'gemini-2.5-pro',
  
  // Model for GST search - can use faster model
  GST_SEARCH_MODEL: 'gemini-3-flash-preview',
  
  // Model for chat/questions - using best for quality responses
  CHAT_MODEL: 'gemini-2.5-pro',
  
  // Fallback model if quota exceeded
  FALLBACK_MODEL: 'gemini-2.5-flash',
};

export default GEMINI_CONFIG;
