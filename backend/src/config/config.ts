
import { CookieOptions } from 'express';

const isProduction = process.env.NODE_ENV === 'production';

export const COOKIE_CONFIG = {
  name: process.env.COOKIE_NAME || 'auth_token',
  
  options: {
    httpOnly: true,                      // Prevents XSS access via document.cookie
    secure: isProduction,                // Requires HTTPS in production
    sameSite: isProduction ? 'lax' : 'lax', // Protects against CSRF ('none' if cross-domain)
    path: '/',
    maxAge: 7 * 24 * 60 * 60 * 1000,     // 7 days in milliseconds
    domain: isProduction ? "localhost" : undefined, // Set your domain in production
  } satisfies CookieOptions,
};
