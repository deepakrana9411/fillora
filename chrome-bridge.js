// Chrome Extension Bridge
// Handles communication between popup and Chrome extension APIs

(function() {
  'use strict';

  // Chrome Extension Bridge Object
  window.chromeBridge = {
    
    // Storage management
    storage: {
      // Get data from Chrome storage
      async get(keys) {
        try {
          if (chrome?.storage?.local) {
            return new Promise((resolve) => {
              chrome.storage.local.get(keys, (result) => {
                resolve(result);
              });
            });
          }
          // Fallback to localStorage
          if (typeof keys === 'string') {
            const value = localStorage.getItem(keys);
            return { [keys]: value ? JSON.parse(value) : null };
          } else if (Array.isArray(keys)) {
            const result = {};
            keys.forEach(key => {
              const value = localStorage.getItem(key);
              result[key] = value ? JSON.parse(value) : null;
            });
            return result;
          } else {
            const result = {};
            Object.keys(keys).forEach(key => {
              const value = localStorage.getItem(key);
              result[key] = value ? JSON.parse(value) : keys[key];
            });
            return result;
          }
        } catch (error) {
          console.error('Storage get error:', error);
          return {};
        }
      },

      // Set data in Chrome storage
      async set(data) {
        try {
          if (chrome?.storage?.local) {
            return new Promise((resolve) => {
              chrome.storage.local.set(data, () => {
                resolve(true);
              });
            });
          }
          // Fallback to localStorage
          Object.keys(data).forEach(key => {
            localStorage.setItem(key, JSON.stringify(data[key]));
          });
          return true;
        } catch (error) {
          console.error('Storage set error:', error);
          return false;
        }
      },

      // Remove data from Chrome storage
      async remove(keys) {
        try {
          if (chrome?.storage?.local) {
            return new Promise((resolve) => {
              chrome.storage.local.remove(keys, () => {
                resolve(true);
              });
            });
          }
          // Fallback to localStorage
          if (Array.isArray(keys)) {
            keys.forEach(key => localStorage.removeItem(key));
          } else {
            localStorage.removeItem(keys);
          }
          return true;
        } catch (error) {
          console.error('Storage remove error:', error);
          return false;
        }
      },

      // Clear all data
      async clear() {
        try {
          if (chrome?.storage?.local) {
            return new Promise((resolve) => {
              chrome.storage.local.clear(() => {
                resolve(true);
              });
            });
          }
          // Fallback to localStorage
          localStorage.clear();
          return true;
        } catch (error) {
          console.error('Storage clear error:', error);
          return false;
        }
      }
    },

    // Session management
    async getSession() {
      try {
        const result = await this.storage.get('fillora_session');
        return result.fillora_session || null;
      } catch (error) {
        console.error('Get session error:', error);
        return null;
      }
    },

    async setSession(session) {
      try {
        await this.storage.set({ fillora_session: session });
        return true;
      } catch (error) {
        console.error('Set session error:', error);
        return false;
      }
    },

    async clearSession() {
      try {
        await this.storage.remove('fillora_session');
        return true;
      } catch (error) {
        console.error('Clear session error:', error);
        return false;
      }
    },

    // User data management
    async getUserData() {
      try {
        const result = await this.storage.get('fillora_user_data');
        return result.fillora_user_data || null;
      } catch (error) {
        console.error('Get user data error:', error);
        return null;
      }
    },

    async setUserData(userData) {
      try {
        await this.storage.set({ fillora_user_data: userData });
        return true;
      } catch (error) {
        console.error('Set user data error:', error);
        return false;
      }
    },

    // Supabase availability check
    isSupabaseAvailable() {
      // Check if Supabase configuration is available
      const config = this.getSupabaseConfig();
      return !!(config.url && config.anonKey);
    },

    // Get Supabase configuration
    getSupabaseConfig() {
      // In a real extension, this would come from environment or storage
      return {
        url: 'https://vgchgkihaxvzgzffgjau.supabase.co',
        anonKey: 'your-anon-key-here' // This should be stored securely
      };
    },

    // Fallback mode management
    isFallbackMode() {
      // Check if we should run in fallback mode
      return !this.isSupabaseAvailable();
    },

    getFallbackMessage() {
      return 'Supabase not configured. Running in local storage mode.';
    },

    // Backend testing
    async testBackend() {
      try {
        const config = this.getSupabaseConfig();
        if (!config.url || !config.anonKey) {
          return { success: false, message: 'Configuration missing' };
        }

        // Test basic connectivity
        const response = await fetch(`${config.url}/rest/v1/`, {
          headers: {
            'apikey': config.anonKey,
            'Authorization': `Bearer ${config.anonKey}`
          }
        });

        return {
          success: response.ok,
          status: response.status,
          message: response.ok ? 'Backend accessible' : 'Backend not accessible'
        };
      } catch (error) {
        return {
          success: false,
          message: error.message,
          error: error
        };
      }
    },

    // Database connectivity check
    async checkDatabase() {
      try {
        const config = this.getSupabaseConfig();
        if (!config.url || !config.anonKey) {
          return { success: false, connected: false, message: 'Configuration missing' };
        }

        // Test database connectivity by trying to access a table
        const response = await fetch(`${config.url}/rest/v1/user_profiles?select=count`, {
          headers: {
            'apikey': config.anonKey,
            'Authorization': `Bearer ${config.anonKey}`
          }
        });

        if (response.ok) {
          return {
            success: true,
            connected: true,
            message: 'Database connected successfully'
          };
        } else if (response.status === 404) {
          // Table doesn't exist, but connection is working
          return {
            success: true,
            connected: true,
            message: 'Database connected (tables may need setup)',
            method: 'table_check'
          };
        } else {
          return {
            success: false,
            connected: false,
            message: `Database check failed: ${response.status}`,
            method: 'http_check'
          };
        }
      } catch (error) {
        return {
          success: false,
          connected: false,
          message: error.message,
          method: 'error_catch'
        };
      }
    },

    // Tab management
    async getActiveTab() {
      try {
        if (chrome?.tabs?.query) {
          const tabs = await new Promise((resolve) => {
            chrome.tabs.query({ active: true, currentWindow: true }, resolve);
          });
          return tabs[0] || null;
        }
        return null;
      } catch (error) {
        console.error('Get active tab error:', error);
        return null;
      }
    },

    // Execute scripts in active tab
    async executeScript(code) {
      try {
        const activeTab = await this.getActiveTab();
        if (!activeTab || !chrome?.scripting?.executeScript) {
          return { success: false, message: 'Scripting not available' };
        }

        const results = await new Promise((resolve) => {
          chrome.scripting.executeScript({
            target: { tabId: activeTab.id },
            func: () => {
              // This function will be executed in the page context
              return eval(code);
            }
          }, resolve);
        });

        return {
          success: true,
          results: results
        };
      } catch (error) {
        return {
          success: false,
          message: error.message,
          error: error
        };
      }
    },

    // Message passing to background script
    async sendMessage(message) {
      try {
        if (chrome?.runtime?.sendMessage) {
          return new Promise((resolve) => {
            chrome.runtime.sendMessage(message, resolve);
          });
        }
        return { success: false, message: 'Runtime messaging not available' };
      } catch (error) {
        return {
          success: false,
          message: error.message,
          error: error
        };
      }
    },

    // Local API for fallback mode
    localAPI: {
      // Simulate API calls when Supabase is not available
      async auth: {
        signIn: async (email, password) => {
          // Check local storage for user
          const users = JSON.parse(localStorage.getItem('fillora_local_users') || '[]');
          const user = users.find(u => u.email === email && u.password === password);
          
          if (user) {
            const session = {
              access_token: 'local_token_' + Date.now(),
              user: user,
              expires_at: Date.now() + (24 * 60 * 60 * 1000) // 24 hours
            };
            
            // Store session
            localStorage.setItem('fillora_session', JSON.stringify(session));
            
            return {
              success: true,
              user: user,
              session: session
            };
          } else {
            return {
              success: false,
              error: 'Invalid credentials'
            };
          }
        },

        signUp: async (email, password, fullName) => {
          const users = JSON.parse(localStorage.getItem('fillora_local_users') || '[]');
          
          // Check if user already exists
          if (users.find(u => u.email === email)) {
            return {
              success: false,
              error: 'User already exists'
            };
          }

          const newUser = {
            id: 'local_user_' + Date.now(),
            email: email,
            fullName: fullName,
            hasCompletedOnboarding: false,
            subscriptionType: 'free',
            isTrialActive: true,
            trialEndsAt: new Date(Date.now() + 14 * 24 * 60 * 60 * 1000).toISOString()
          };

          users.push({ ...newUser, password: password });
          localStorage.setItem('fillora_local_users', JSON.stringify(users));

          const session = {
            access_token: 'local_token_' + Date.now(),
            user: newUser,
            expires_at: Date.now() + (24 * 60 * 60 * 1000)
          };

          localStorage.setItem('fillora_session', JSON.stringify(session));

          return {
            success: true,
            user: newUser,
            session: session
          };
        }
      }
    },

    // Utility functions
    utils: {
      // Generate unique ID
      generateId() {
        return 'id_' + Date.now() + '_' + Math.random().toString(36).substr(2, 9);
      },

      // Format date
      formatDate(date) {
        return new Date(date).toLocaleDateString();
      },

      // Debounce function
      debounce(func, wait) {
        let timeout;
        return function executedFunction(...args) {
          const later = () => {
            clearTimeout(timeout);
            func(...args);
          };
          clearTimeout(timeout);
          timeout = setTimeout(later, wait);
        };
      }
    }
  };

  // Initialize bridge
  console.log('🚀 Fillora Chrome Extension Bridge initialized');
  
})(); 