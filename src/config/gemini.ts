// Gemini AI Configuration

/**
 * Gemini Model Options:
 * 
 * gemini-1.5-flash (Recommended for most use cases)
 * - Faster responses
 * - 1,500 requests per day (free tier)
 * - Higher token limits
 * - Good for analysis and chat
 * 
 * gemini-1.5-pro (Premium, limited free tier)
 * - More accurate for complex tasks
 * - 50 requests per day (free tier)
 * - Lower token limits
 * - Use only when you need highest quality
 * 
 * gemini-2.0-flash-exp (Experimental, fastest)
 * - Fastest responses
 * - Good for real-time applications
 * - May have different limits
 */

export const GEMINI_CONFIG = {
  // Default model for analysis
  ANALYSIS_MODEL: 'gemini-1.5-flash',
  
  // Model for GST search
  GST_SEARCH_MODEL: 'gemini-1.5-flash',
  
  // Model for chat/questions
  CHAT_MODEL: 'gemini-1.5-flash',
  
  // Fallback model if quota exceeded
  FALLBACK_MODEL: 'gemini-1.5-flash',
};

export default GEMINI_CONFIG;
