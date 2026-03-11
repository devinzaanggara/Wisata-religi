/**
 * Environment variables configuration
 * All environment variables must be prefixed with VITE_ to be accessible in Vite
 */

export const env = {
  // App Configuration
  APP_TITLE: import.meta.env.VITE_APP_TITLE || 'Wisata Religi Indonesia',
  APP_DESCRIPTION: import.meta.env.VITE_APP_DESCRIPTION || 'Nikmati perjalanan ziarah yang bermakna',
  
  // API Configuration
  API_BASE_URL: import.meta.env.VITE_API_BASE_URL || 'http://localhost:5001',
  
  // WhatsApp Configuration
  WHATSAPP_PHONE: import.meta.env.VITE_WHATSAPP_PHONE || '6281234567890',
  
  // Environment
  NODE_ENV: import.meta.env.VITE_NODE_ENV || 'development',
  IS_DEVELOPMENT: import.meta.env.DEV,
  IS_PRODUCTION: import.meta.env.PROD,
} as const;

// Type-safe environment variable access
export const getEnvVar = (key: keyof typeof env): string => {
  return env[key];
};
