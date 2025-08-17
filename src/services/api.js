import axios from 'axios';
import Cookies from 'js-cookie';

// Simulated backend data storage
let users = JSON.parse(localStorage.getItem('simulatedUsers') || '[]');
let passwordResetTokens = new Map();

// API Base URL (simulated)
const API_BASE_URL = 'http://localhost:3001/api';

// Axios instance with interceptors
const api = axios.create({
  baseURL: API_BASE_URL,
  timeout: 10000,
  withCredentials: true, // For HttpOnly cookies
});

// Request interceptor to add auth token
api.interceptors.request.use(
  (config) => {
    const token = Cookies.get('authToken');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// Response interceptor for token refresh and error handling
api.interceptors.response.use(
  (response) => response,
  async (error) => {
    const originalRequest = error.config;
    
    if (error.response?.status === 401 && !originalRequest._retry) {
      originalRequest._retry = true;
      
      // Try to refresh token
      try {
        const refreshToken = Cookies.get('refreshToken');
        if (refreshToken) {
          const response = await api.post('/auth/refresh', { refreshToken });
          const { accessToken } = response.data;
          
          // Set new token
          Cookies.set('authToken', accessToken, { 
            expires: 1/24, // 1 hour
            secure: true,
            sameSite: 'strict'
          });
          
          // Retry original request
          originalRequest.headers.Authorization = `Bearer ${accessToken}`;
          return api(originalRequest);
        }
      } catch (refreshError) {
        // Refresh failed, redirect to login
        Cookies.remove('authToken');
        Cookies.remove('refreshToken');
        window.location.href = '/login';
        return Promise.reject(refreshError);
      }
    }
    
    return Promise.reject(error);
  }
);

// Simulated backend functions
const simulateBackend = {
  // User management
  users: users,
  
  // Password reset tokens (in-memory for simulation)
  passwordResetTokens: passwordResetTokens,
  
  // Rate limiting simulation
  loginAttempts: new Map(),
  
  // Save users to localStorage (simulating database)
  saveUsers() {
    localStorage.setItem('simulatedUsers', JSON.stringify(this.users));
  },
  
  // Check rate limiting
  checkRateLimit(email) {
    const attempts = this.loginAttempts.get(email) || 0;
    if (attempts >= 5) {
      const lastAttempt = this.loginAttempts.get(`${email}_time`) || 0;
      const timeDiff = Date.now() - lastAttempt;
      if (timeDiff < 15 * 60 * 1000) { // 15 minutes lockout
        return false;
      } else {
        this.loginAttempts.delete(email);
        this.loginAttempts.delete(`${email}_time`);
      }
    }
    return true;
  },
  
  // Record login attempt
  recordLoginAttempt(email, success) {
    if (success) {
      this.loginAttempts.delete(email);
      this.loginAttempts.delete(`${email}_time`);
    } else {
      const attempts = (this.loginAttempts.get(email) || 0) + 1;
      this.loginAttempts.set(email, attempts);
      this.loginAttempts.set(`${email}_time`, Date.now());
    }
  }
};

// Authentication API functions
export const authAPI = {
  // Login
  async login(email, password) {
    try {
      // Simulate API delay
      await new Promise(resolve => setTimeout(resolve, 800));
      
      // Check rate limiting
      if (!simulateBackend.checkRateLimit(email)) {
        throw new Error('Too many login attempts. Please try again in 15 minutes.');
      }
      
      // Find user
      const user = simulateBackend.users.find(u => u.email === email);
      if (!user) {
        simulateBackend.recordLoginAttempt(email, false);
        throw new Error('Invalid credentials');
      }
      
      // Verify password (simulating bcrypt.compare)
      if (user.password !== password) { // In real app, use bcrypt.compare
        simulateBackend.recordLoginAttempt(email, false);
        throw new Error('Invalid credentials');
      }
      
      // Generate JWT tokens
      const accessToken = generateJWT({ 
        userId: user.id, 
        email: user.email, 
        role: user.role 
      }, '1h');
      
      const refreshToken = generateJWT({ 
        userId: user.id, 
        type: 'refresh' 
      }, '7d');
      
      // Set cookies (HttpOnly in real app)
      Cookies.set('authToken', accessToken, { 
        expires: 1/24, // 1 hour
        secure: true,
        sameSite: 'strict'
      });
      
      Cookies.set('refreshToken', refreshToken, { 
        expires: 7, // 7 days
        secure: true,
        sameSite: 'strict'
      });
      
      simulateBackend.recordLoginAttempt(email, true);
      
      return {
        success: true,
        user: {
          id: user.id,
          email: user.email,
          role: user.role,
          name: user.name
        },
        accessToken,
        refreshToken
      };
    } catch (error) {
      throw error;
    }
  },
  
  // Register
  async register(userData) {
    try {
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      // Check if user exists
      if (simulateBackend.users.find(u => u.email === userData.email)) {
        throw new Error('User already exists');
      }
      
      // Hash password (simulating bcrypt.hash)
      const hashedPassword = userData.password; // In real app, use bcrypt.hash
      
      // Create user
      const newUser = {
        id: Date.now().toString(),
        email: userData.email,
        password: hashedPassword,
        role: userData.role || 'user',
        name: userData.name || '',
        createdAt: new Date().toISOString()
      };
      
      simulateBackend.users.push(newUser);
      simulateBackend.saveUsers();
      
      return {
        success: true,
        user: {
          id: newUser.id,
          email: newUser.email,
          role: newUser.role,
          name: newUser.name
        }
      };
    } catch (error) {
      throw error;
    }
  },
  
  // Forgot Password
  async forgotPassword(email) {
    try {
      await new Promise(resolve => setTimeout(resolve, 600));
      
      const user = simulateBackend.users.find(u => u.email === email);
      if (!user) {
        throw new Error('User not found');
      }
      
      // Generate password reset token (5 minutes expiry)
      const resetToken = generateJWT({ 
        userId: user.id, 
        email: user.email, 
        type: 'password-reset' 
      }, '5m');
      
      // Store token with expiry
      simulateBackend.passwordResetTokens.set(resetToken, {
        userId: user.id,
        email: user.email,
        expiresAt: Date.now() + (5 * 60 * 1000)
      });
      
      // In real app, send email with reset link
      console.log('Password reset token generated:', resetToken);
      
      return {
        success: true,
        message: 'Password reset link sent to your email'
      };
    } catch (error) {
      throw error;
    }
  },
  
  // Reset Password
  async resetPassword(token, newPassword) {
    try {
      await new Promise(resolve => setTimeout(resolve, 800));
      
      // Verify token
      const tokenData = simulateBackend.passwordResetTokens.get(token);
      if (!tokenData || Date.now() > tokenData.expiresAt) {
        throw new Error('Invalid or expired reset token');
      }
      
      // Update password
      const user = simulateBackend.users.find(u => u.id === tokenData.userId);
      if (user) {
        user.password = newPassword; // In real app, hash with bcrypt
        simulateBackend.saveUsers();
        
        // Remove used token
        simulateBackend.passwordResetTokens.delete(token);
        
        return {
          success: true,
          message: 'Password updated successfully'
        };
      }
      
      throw new Error('User not found');
    } catch (error) {
      throw error;
    }
  },
  
  // Refresh Token
  async refreshToken(refreshToken) {
    try {
      await new Promise(resolve => setTimeout(resolve, 300));
      
      // Verify refresh token
      const decoded = verifyJWT(refreshToken);
      if (!decoded || decoded.type !== 'refresh') {
        throw new Error('Invalid refresh token');
      }
      
      // Generate new access token
      const user = simulateBackend.users.find(u => u.id === decoded.userId);
      if (!user) {
        throw new Error('User not found');
      }
      
      const newAccessToken = generateJWT({ 
        userId: user.id, 
        email: user.email, 
        role: user.role 
      }, '1h');
      
      // Update cookie
      Cookies.set('authToken', newAccessToken, { 
        expires: 1/24,
        secure: true,
        sameSite: 'strict'
      });
      
      return {
        success: true,
        accessToken: newAccessToken
      };
    } catch (error) {
      throw error;
    }
  },
  
  // Logout
  async logout() {
    try {
      // Clear cookies
      Cookies.remove('authToken');
      Cookies.remove('refreshToken');
      
      return { success: true };
    } catch (error) {
      throw error;
    }
  },
  
  // Verify current token
  async verifyToken() {
    try {
      const token = Cookies.get('authToken');
      if (!token) {
        throw new Error('No token found');
      }
      
      const decoded = verifyJWT(token);
      if (!decoded) {
        throw new Error('Invalid token');
      }
      
      const user = simulateBackend.users.find(u => u.id === decoded.userId);
      if (!user) {
        throw new Error('User not found');
      }
      
      return {
        success: true,
        user: {
          id: user.id,
          email: user.email,
          role: user.role,
          name: user.name
        }
      };
    } catch (error) {
      throw error;
    }
  }
};

// JWT utility functions (simplified for frontend simulation)
function generateJWT(payload, expiresIn) {
  const header = { alg: 'HS256', typ: 'JWT' };
  const now = Math.floor(Date.now() / 1000);
  
  let exp;
  if (expiresIn === '1h') exp = now + (60 * 60);
  else if (expiresIn === '7d') exp = now + (7 * 24 * 60 * 60);
  else if (expiresIn === '5m') exp = now + (5 * 60);
  else exp = now + (60 * 60); // Default 1 hour
  
  const tokenPayload = {
    ...payload,
    iat: now,
    exp: exp
  };
  
  // Simulate JWT encoding (in real app, use jsonwebtoken library)
  const encodedHeader = btoa(JSON.stringify(header));
  const encodedPayload = btoa(JSON.stringify(tokenPayload));
  const signature = btoa('simulated-signature');
  
  return `${encodedHeader}.${encodedPayload}.${signature}`;
}

function verifyJWT(token) {
  try {
    const parts = token.split('.');
    if (parts.length !== 3) return null;
    
    const payload = JSON.parse(atob(parts[1]));
    const now = Math.floor(Date.now() / 1000);
    
    if (payload.exp && payload.exp < now) {
      return null; // Token expired
    }
    
    return payload;
  } catch (error) {
    return null;
  }
}

export default api;

