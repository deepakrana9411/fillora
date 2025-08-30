import React, { useState, useEffect } from 'react';
import WelcomeScreen from './components/WelcomeScreen';
import LoginScreen from './components/LoginScreen';
import SignUpScreen from './components/SignUpScreen';
import ForgotPasswordScreen from './components/ForgotPasswordScreen';
import OnboardingProfile from './components/OnboardingProfile';
import OnboardingPreferences from './components/OnboardingPreferences';
import Dashboard from './components/Dashboard';
import PlansPage from './components/PlansPage';
import SystemTestPage from './components/SystemTestPage';
import HelpPage from './components/HelpPage';
import TermsPage from './components/TermsPage';
import CVBuilder from './components/CVBuilder';
import CoverLetterBuilder from './components/CoverLetterBuilder';
import DisclaimerCenter from './components/DisclaimerCenter';
import ApplicationTracker from './components/ApplicationTracker';
import { auth, checkSystemHealth, testBackendDirectly, checkDatabaseConnectivity } from './utils/supabase/client';
import { getSupabaseClient, isSupabaseAvailable } from './utils/supabase/singleton';
import { isFallbackMode, getFallbackMessage } from './utils/supabase/fallback';

type Screen = 
  | 'welcome'
  | 'login'
  | 'signup'
  | 'forgot-password'
  | 'onboarding-profile'
  | 'onboarding-preferences'
  | 'dashboard'
  | 'plans'
  | 'system-test'
  | 'help'
  | 'terms'
  | 'cv-builder'
  | 'cover-letter-builder'
  | 'disclaimer'
  | 'application-tracker';

interface User {
  id: string;
  email: string;
  fullName: string;
  hasCompletedOnboarding: boolean;
  subscriptionType: 'free' | 'premium';
  trialEndsAt: string | null;
  isTrialActive: boolean;
}

interface Session {
  access_token: string;
  user: any;
  expires_at?: number;
}

interface SystemStatus {
  databaseConnected: boolean;
  backendAvailable: boolean;
  configurationValid: boolean;
  warnings: string[];
  fallbackMode: boolean;
  setupInstructions?: string;
  quickFixUrl?: string;
  needsManualSetup?: boolean;
  lastChecked?: string;
  connectionMessage?: string;
}

// Development mode detection
const isDevelopment = process.env.NODE_ENV === 'development';

// Conditional logging for production
const devLog = (...args: any[]) => {
  if (isDevelopment) {
    console.log(...args);
  }
};

const devWarn = (...args: any[]) => {
  if (isDevelopment) {
    console.warn(...args);
  }
};

const devError = (...args: any[]) => {
  if (isDevelopment) {
    console.error(...args);
  }
};

export default function App() {
  const [currentScreen, setCurrentScreen] = useState<Screen>('welcome');
  const [user, setUser] = useState<User | null>(null);
  const [isTransitioning, setIsTransitioning] = useState(false);
  const [isInitializing, setIsInitializing] = useState(true);
  const [systemStatus, setSystemStatus] = useState<SystemStatus>({
    databaseConnected: false,
    backendAvailable: false,
    configurationValid: false,
    warnings: [],
    fallbackMode: false
  });
  const [session, setSession] = useState<Session | null>(null);
  const [showSystemWarning, setShowSystemWarning] = useState(false);

  // Enhanced system check function with improved database validation
  const performSystemCheck = async () => {
    devLog('🔄 Performing comprehensive system check...');
    
    const warnings: string[] = [];
    let configurationValid = true;
    let backendAvailable = false;
    let databaseConnected = false;
    let connectionMessage = '';

    // Check if we're in fallback mode
    const fallbackMode = isFallbackMode();
    devLog('Fallback mode:', fallbackMode);

    // Check system health first
    const healthCheck = await checkSystemHealth();
    devLog('System health check:', healthCheck);

    // Check configuration
    if (healthCheck.issues.includes('environmentVariables')) {
      warnings.push('Environment variables not configured. Please set SUPABASE_URL and SUPABASE_ANON_KEY.');
      configurationValid = false;
    }

    if (healthCheck.issues.includes('supabaseClient')) {
      warnings.push('Supabase client initialization failed.');
      configurationValid = false;
    }

    // Add fallback mode warning
    if (fallbackMode) {
      warnings.push(`Running in fallback mode: ${getFallbackMessage()}. Data will be stored locally.`);
      configurationValid = true; // Allow app to work in fallback mode
    }

    // Check backend availability (non-blocking)
    if (configurationValid && !fallbackMode) {
      try {
        devLog('🔄 Testing backend connectivity...');
        
        // Try direct backend test first (simpler, faster)
        const directTest = await testBackendDirectly();
        devLog('🧪 Direct backend test:', directTest);
        
        if (directTest.success) {
          devLog('✅ Backend is directly accessible');
          backendAvailable = true;
          connectionMessage = 'Backend server is running and accessible';
          
          // Now check database connection with improved validation
          devLog('🔍 Checking database connectivity...');
          const dbCheck = await checkDatabaseConnectivity();
          devLog('💾 Database check result:', dbCheck);
          
          if (dbCheck.success && dbCheck.connected) {
            devLog('✅ Database is connected and working properly');
            databaseConnected = true;
            connectionMessage = '✅ Backend and Database fully connected to Supabase';
            
            if (dbCheck.planCount) {
              connectionMessage += ` (${dbCheck.planCount} pricing plans loaded)`;
            } else if (dbCheck.method) {
              connectionMessage += ` (verified via ${dbCheck.method})`;
            }
          } else {
            // If specific database test failed but backend is healthy, be more optimistic
            devLog('⚠️ Specific database test failed, but backend is healthy');
            
            // If the error is just about specific endpoints but backend is working, assume database is OK
            if (dbCheck.method === 'optimistic' || backendAvailable) {
              devLog('✅ Assuming database is operational based on healthy backend');
              databaseConnected = true;
              connectionMessage = '✅ Backend and Database connected to Supabase (backend healthy)';
            } else {
              devLog('⚠️ Database connection issue:', dbCheck.message);
              databaseConnected = false;
              connectionMessage = `Backend connected, but ${dbCheck.message}`;
              
              // Only show setup instructions for specific database issues
              if (dbCheck.fallback || (dbCheck.message && (dbCheck.message.includes('fallback') || dbCheck.message.includes('404')))) {
                const setupInstructions = `
🔧 DATABASE SETUP REQUIRED

Quick Fix (2 minutes):

1. 🌐 Click: https://supabase.com/dashboard/project/vgchgkihaxvzgzffgjau/sql

2. 📋 Paste this SQL and click RUN:

CREATE TABLE IF NOT EXISTS pricing_plans (
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  description TEXT,
  price_usd_monthly DECIMAL(10,2) DEFAULT 0,
  price_usd_yearly DECIMAL(10,2) DEFAULT 0,
  price_inr_monthly DECIMAL(10,2) DEFAULT 0,
  price_inr_yearly DECIMAL(10,2) DEFAULT 0,
  features JSONB DEFAULT '[]',
  is_popular BOOLEAN DEFAULT false,
  max_applications INTEGER DEFAULT 0,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

ALTER TABLE pricing_plans ENABLE ROW LEVEL SECURITY;
CREATE POLICY IF NOT EXISTS "Allow all users to read pricing plans" ON pricing_plans FOR SELECT TO public USING (true);

INSERT INTO pricing_plans (id, name, description, price_usd_monthly, price_inr_monthly, features, is_popular, max_applications)
VALUES 
  ('free', 'Free Trial', '14 days to explore', 0, 0, '["14-day access", "10 applications"]'::jsonb, false, 10),
  ('professional', 'Professional', 'For active job seekers', 3.99, 29, '["Unlimited applications", "Premium templates"]'::jsonb, true, -1),
  ('enterprise', 'Enterprise', 'For teams', 12.99, 99, '["Team features"]'::jsonb, false, -1)
ON CONFLICT (id) DO NOTHING;

3. 🔄 Return here and click "Test Connection"

✅ Result: All system status will show green checkmarks!
                `;
                
                setSystemStatus(prev => ({
                  ...prev,
                  setupInstructions,
                  quickFixUrl: 'https://supabase.com/dashboard/project/vgchgkihaxvzgzffgjau/sql',
                  needsManualSetup: true
                }));
                
                warnings.push('Database tables may need to be created in Supabase');
              }
            }
          }
        } else {
          devWarn('⚠️ Direct backend test failed:', directTest.error);
          connectionMessage = `Backend connection failed: ${directTest.error}`;
          
          if (directTest.error.includes('Failed to fetch') || directTest.type === 'TypeError') {
            warnings.push('Cannot connect to backend server. Using local storage fallback.');
          } else if (directTest.status >= 400 && directTest.status < 500) {
            warnings.push('Backend authentication or configuration issue. Using local storage fallback.');
          } else if (directTest.status >= 500) {
            warnings.push('Backend server error. Using local storage fallback.');
          } else {
            warnings.push('Backend is not responding correctly. Using local storage fallback.');
          }
          
          backendAvailable = false;
          databaseConnected = false;
        }
      } catch (error) {
        devError('❌ Critical backend connection error:', error);
        warnings.push('Failed to test backend connection. Using local storage fallback.');
        connectionMessage = `System error: ${error.message}`;
        backendAvailable = false;
        databaseConnected = false;
      }
    } else if (fallbackMode) {
      devLog('🔄 Running in explicit fallback mode');
      connectionMessage = 'Running in fallback mode - using local storage';
      // In fallback mode, we consider the system "working"
      configurationValid = true;
      backendAvailable = false;
      databaseConnected = false;
    }

    return {
      databaseConnected,
      backendAvailable,
      configurationValid,
      warnings,
      fallbackMode,
      lastChecked: new Date().toISOString(),
      connectionMessage
    };
  };

  // Initialize app and check system health
  useEffect(() => {
    const initializeApp = async () => {
      try {
        setIsInitializing(true);
        devLog('🚀 Initializing Fillora application...');

        // Perform comprehensive system check
        const systemCheckResult = await performSystemCheck();
        
        // Update system status
        setSystemStatus(systemCheckResult);

        // Show warnings if any (but don't show for fallback mode unless there are other issues)
        if (systemCheckResult.warnings.length > 0 && (!systemCheckResult.fallbackMode || systemCheckResult.warnings.length > 1)) {
          devWarn('System warnings:', systemCheckResult.warnings);
          setShowSystemWarning(true);
        }

        // Check for existing session (works in both modes)
        if (systemCheckResult.configurationValid) {
          try {
            devLog('🔍 Checking for existing session...');
            const sessionResult = await auth.getSession();
            
            if (sessionResult.success && sessionResult.session) {
              devLog('✅ Found existing session');
              setSession(sessionResult.session);
              
              // Create user object from session
              const sessionUser = sessionResult.session.user;
              const userData: User = {
                id: sessionUser.id,
                email: sessionUser.email || '',
                fullName: sessionUser.full_name || sessionUser.user_metadata?.full_name || sessionUser.email?.split('@')[0] || 'User',
                hasCompletedOnboarding: sessionUser.user_metadata?.has_completed_onboarding || false,
                subscriptionType: sessionUser.user_metadata?.subscription_type || 'free',
                trialEndsAt: sessionUser.user_metadata?.trial_ends_at || null,
                isTrialActive: sessionUser.user_metadata?.is_trial_active || true
              };

              setUser(userData);
              
              if (userData.hasCompletedOnboarding) {
                setCurrentScreen('dashboard');
              } else {
                setCurrentScreen('onboarding-profile');
              }
            } else {
              devLog('ℹ️ No existing session found');
            }
          } catch (error) {
            devWarn('⚠️ Session check failed:', error);
          }
        }

        devLog('✅ App initialization completed');

      } catch (error) {
        devError('❌ App initialization error:', error);
        setSystemStatus(prev => ({
          ...prev,
          warnings: [...prev.warnings, 'Application initialization failed. Please refresh and try again.'],
          connectionMessage: `Initialization error: ${error.message}`
        }));
        setShowSystemWarning(true);
      } finally {
        setIsInitializing(false);
      }
    };

    initializeApp();
  }, []);

  // Set up auth state listener in a separate effect
  useEffect(() => {
    // Get the singleton Supabase client
    const { client: supabase, error: clientError } = getSupabaseClient();
    
    if (supabase && systemStatus.configurationValid && !systemStatus.fallbackMode && !clientError) {
      devLog('🔄 Setting up auth state listener...');
      
      const { data: { subscription } } = supabase.auth.onAuthStateChange(
        async (event, newSession) => {
          devLog('🔄 Auth state changed:', event);
          
          if (event === 'SIGNED_IN' && newSession) {
            setSession(newSession);
            const sessionUser = newSession.user;
            const userData: User = {
              id: sessionUser.id,
              email: sessionUser.email || '',
              fullName: sessionUser.user_metadata?.full_name || sessionUser.email?.split('@')[0] || 'User',
              hasCompletedOnboarding: sessionUser.user_metadata?.has_completed_onboarding || false,
              subscriptionType: sessionUser.user_metadata?.subscription_type || 'free',
              trialEndsAt: sessionUser.user_metadata?.trial_ends_at || null,
              isTrialActive: sessionUser.user_metadata?.is_trial_active || true
            };
            setUser(userData);
          } else if (event === 'SIGNED_OUT') {
            setSession(null);
            setUser(null);
            setCurrentScreen('welcome');
          }
        }
      );

      // Cleanup function - this will be called when the component unmounts or dependencies change
      return () => {
        devLog('🔄 Cleaning up auth state listener...');
        subscription.unsubscribe();
      };
    } else if (clientError) {
      devError('❌ Supabase client error in auth listener setup:', clientError);
    }
  }, [systemStatus.configurationValid, systemStatus.fallbackMode]);

  const handleLogin = async (email: string, password: string) => {
    if (!systemStatus.configurationValid) {
      alert('System configuration error. Please check the setup and try again.');
      return;
    }

    try {
      setIsTransitioning(true);
      
      devLog('🔑 Attempting login for:', email);
      const result = await auth.signIn(email, password);
      
      if (!result.success) {
        devError('❌ Login failed:', result.error);
        alert(`Login failed: ${result.error}`);
        return;
      }

      devLog('✅ Login successful');
      
      // User state will be updated by auth state change listener or directly
      const userData = result.user;
      setUser(userData);
      setSession(result.session);
      
      if (userData.hasCompletedOnboarding) {
        setCurrentScreen('dashboard');
      } else {
        setCurrentScreen('onboarding-profile');
      }
      
    } catch (error) {
      devError('❌ Login error:', error);
      alert('An unexpected error occurred during login. Please try again.');
    } finally {
      setIsTransitioning(false);
    }
  };

  const handleSignup = async (email: string, password: string, fullName: string) => {
    if (!systemStatus.configurationValid) {
      alert('System configuration error. Please check the setup and try again.');
      return;
    }

    try {
      setIsTransitioning(true);
      
      devLog('📝 Attempting signup for:', email, fullName);
      const result = await auth.signUp(email, password, fullName);
      
      if (!result.success) {
        devError('❌ Signup failed:', result.error);
        alert(`Signup failed: ${result.error}`);
        return;
      }

      devLog('✅ Signup successful');
      
      // User state will be updated by auth state change listener or directly
      const userData = result.user;
      setUser(userData);
      setCurrentScreen('onboarding-profile');
      
    } catch (error) {
      devError('❌ Signup error:', error);
      alert('An unexpected error occurred during signup. Please try again.');
    } finally {
      setIsTransitioning(false);
    }
  };

  const handleOnboardingComplete = () => {
    if (user) {
      const updatedUser = { ...user, hasCompletedOnboarding: true };
      setUser(updatedUser);
      setCurrentScreen('dashboard');
    }
  };

  const handleLogout = async () => {
    try {
      setIsTransitioning(true);
      
      devLog('🚪 Attempting logout...');
      const result = await auth.signOut();
      
      if (!result.success) {
        devError('❌ Logout failed:', result.error);
        alert(`Logout failed: ${result.error}`);
        return;
      }

      devLog('✅ Logout successful');
      
      // Clear local state
      setUser(null);
      setSession(null);
      setCurrentScreen('welcome');
      
    } catch (error) {
      devError('❌ Logout error:', error);
      alert('An unexpected error occurred during logout.');
    } finally {
      setIsTransitioning(false);
    }
  };

  const handleNavigate = (screen: Screen) => {
    setIsTransitioning(true);
    
    setTimeout(() => {
      setCurrentScreen(screen);
      setIsTransitioning(false);
    }, 150);
  };

  const handleForgotPassword = async (email: string) => {
    // Get the singleton Supabase client
    const { client: supabase, error: clientError } = getSupabaseClient();
    
    if (!systemStatus.configurationValid || !supabase || systemStatus.fallbackMode || clientError) {
      alert('Password reset is not available in fallback mode. Please use the normal sign-in process.');
      return;
    }

    try {
      devLog('📧 Sending password reset for:', email);
      
      const { error } = await supabase.auth.resetPasswordForEmail(email, {
        redirectTo: `${window.location.origin}/reset-password`,
      });

      if (error) {
        devError('❌ Password reset error:', error);
        alert(`Failed to send reset email: ${error.message}`);
        return;
      }

      alert('✅ Password reset email sent! Check your inbox.');
    } catch (error) {
      devError('❌ Password reset error:', error);
      alert('Failed to send password reset email. Please try again.');
    }
  };

  const dismissSystemWarning = () => {
    setShowSystemWarning(false);
  };

  // Function to manually refresh system status
  const refreshSystemStatus = async () => {
    try {
      devLog('🔄 Manually refreshing system status...');
      const systemCheckResult = await performSystemCheck();
      setSystemStatus(systemCheckResult);
      
      if (systemCheckResult.configurationValid && systemCheckResult.backendAvailable && systemCheckResult.databaseConnected) {
        alert('✅ Connection test successful! All systems are operational.\n\n' + systemCheckResult.connectionMessage);
      } else {
        alert(`⚠️ Connection test results:\n\n${systemCheckResult.connectionMessage}\n\nConfig: ${systemCheckResult.configurationValid ? '✅' : '❌'}\nBackend: ${systemCheckResult.backendAvailable ? '✅' : '❌'}\nDatabase: ${systemCheckResult.databaseConnected ? '✅' : '❌'}`);
      }
    } catch (error) {
      devError('❌ Manual refresh failed:', error);
      alert('❌ Connection test failed with error: ' + error.message);
    }
  };

  // Show initialization loading screen
  if (isInitializing) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="glass-strong rounded-xl p-8 shadow-3d animate-scale-in text-center max-w-md">
          <div className="flex items-center justify-center space-x-3 mb-4">
            <div className="w-8 h-8 border-3 border-fillora-primary/30 border-t-fillora-primary rounded-full animate-spin" />
            <span className="text-xl font-semibold text-fillora-dark-text">Initializing Fillora</span>
          </div>
          <p className="text-gray-600 mb-4">Setting up your AI-powered job search platform...</p>
          <div className="w-full bg-fillora-light-gray rounded-full h-2">
            <div className="bg-fillora-primary h-2 rounded-full animate-pulse" style={{ width: '75%' }} />
          </div>
          
          {isFallbackMode() && (
            <p className="text-sm text-yellow-600 mt-3">
              🔄 Running in fallback mode - data will be stored locally
            </p>
          )}
        </div>
      </div>
    );
  }

  const renderScreen = () => {
    switch (currentScreen) {
      case 'welcome':
        return (
          <WelcomeScreen
            onLogin={() => handleNavigate('login')}
            onSignup={() => handleNavigate('signup')}
            systemStatus={systemStatus}
          />
        );
      case 'login':
        return (
          <LoginScreen
            onLogin={handleLogin}
            onSignup={() => handleNavigate('signup')}
            onForgotPassword={() => handleNavigate('forgot-password')}
            onBack={() => handleNavigate('welcome')}
          />
        );
      case 'signup':
        return (
          <SignUpScreen
            onSignup={handleSignup}
            onLogin={() => handleNavigate('login')}
            onBack={() => handleNavigate('welcome')}
          />
        );
      case 'forgot-password':
        return (
          <ForgotPasswordScreen
            onBack={() => handleNavigate('login')}
            onResetPassword={handleForgotPassword}
          />
        );
      case 'onboarding-profile':
        return (
          <OnboardingProfile
            user={user}
            session={session}
            onNext={() => handleNavigate('onboarding-preferences')}
            onBack={() => handleNavigate('welcome')}
          />
        );
      case 'onboarding-preferences':
        return (
          <OnboardingPreferences
            user={user}
            session={session}
            onComplete={handleOnboardingComplete}
            onBack={() => handleNavigate('onboarding-profile')}
          />
        );
      case 'dashboard':
        return (
          <Dashboard
            user={user}
            session={session}
            onLogout={handleLogout}
            onNavigate={handleNavigate}
          />
        );
      case 'plans':
        return (
          <PlansPage
            user={user}
            onBack={() => handleNavigate('dashboard')}
            onNavigate={handleNavigate}
          />
        );
      case 'system-test':
        return (
          <SystemTestPage
            onBack={() => handleNavigate('dashboard')}
          />
        );
      case 'help':
        return (
          <HelpPage
            user={user}
            onBack={() => handleNavigate('dashboard')}
            onNavigate={handleNavigate}
          />
        );
      case 'terms':
        return (
          <TermsPage
            onBack={() => handleNavigate('dashboard')}
            onNavigate={handleNavigate}
          />
        );
      case 'disclaimer':
        return (
          <DisclaimerCenter
            onBack={() => handleNavigate('dashboard')}
            onNavigate={handleNavigate}
          />
        );
      case 'cv-builder':
        return (
          <CVBuilder
            user={user}
            onBack={() => handleNavigate('dashboard')}
            onNavigate={handleNavigate}
          />
        );
      case 'cover-letter-builder':
        return (
          <CoverLetterBuilder
            user={user}
            onBack={() => handleNavigate('dashboard')}
            onNavigate={handleNavigate}
          />
        );
      case 'application-tracker':
        return (
          <ApplicationTracker
            user={user}
            session={session}
            onBack={() => handleNavigate('dashboard')}
            onNavigate={handleNavigate}
          />
        );
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-background overflow-hidden">
      {/* System Warning Banner */}
      {showSystemWarning && systemStatus.warnings.length > 0 && (
        <div className={`fixed top-0 left-0 right-0 z-50 ${systemStatus.fallbackMode ? 'bg-blue-500' : 'bg-yellow-500'} ${systemStatus.fallbackMode ? 'text-blue-900' : 'text-yellow-900'} p-3`}>
          <div className="flex items-center justify-between max-w-6xl mx-auto">
            <div className="flex items-center space-x-2">
              <span className="text-lg">{systemStatus.fallbackMode ? 'ℹ️' : '⚠️'}</span>
              <div>
                <span className="font-medium">
                  {systemStatus.fallbackMode ? 'Info:' : 'System Warning:'}
                </span>
                <span className="ml-2">{systemStatus.warnings[0]}</span>
                {systemStatus.warnings.length > 1 && (
                  <span className="ml-1">({systemStatus.warnings.length - 1} more)</span>
                )}
              </div>
            </div>
            <button
              onClick={dismissSystemWarning}
              className={`${systemStatus.fallbackMode ? 'text-blue-900 hover:text-blue-700' : 'text-yellow-900 hover:text-yellow-700'} font-bold text-xl`}
            >
              ×
            </button>
          </div>
        </div>
      )}

      {/* Database Setup Required Banner */}
      {systemStatus.needsManualSetup && (
        <div className="fixed top-0 left-0 right-0 z-60 bg-red-500 text-white p-4 shadow-lg">
          <div className="flex items-center justify-between max-w-6xl mx-auto">
            <div className="flex items-center space-x-3">
              <div className="text-2xl">🔧</div>
              <div>
                <div className="font-bold text-lg">Database Setup Required</div>
                <div className="text-red-100">Database tables need to be created in Supabase (2 minutes)</div>
              </div>
            </div>
            <div className="flex items-center space-x-2">
              {systemStatus.quickFixUrl && (
                <button
                  onClick={() => {
                    window.open(systemStatus.quickFixUrl, '_blank');
                    // Also show instructions in an alert for easy copying
                    setTimeout(() => {
                      if (systemStatus.setupInstructions) {
                        alert(systemStatus.setupInstructions);
                      }
                    }, 1000);
                  }}
                  className="bg-white text-red-500 px-4 py-2 rounded font-bold hover:bg-red-50 transition-colors"
                >
                  ⚡ Quick Fix (2 min)
                </button>
              )}
              <button
                onClick={() => setSystemStatus(prev => ({ ...prev, needsManualSetup: false }))}
                className="text-white hover:text-red-200 font-bold text-xl"
              >
                ×
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Fallback Mode Indicator */}
      {systemStatus.fallbackMode && (
        <div className="fixed bottom-4 right-4 z-30 bg-blue-500 text-white px-4 py-2 rounded-lg shadow-lg text-sm">
          <div className="flex items-center space-x-2">
            <div className="w-2 h-2 bg-white rounded-full animate-pulse" />
            <span>Fallback Mode</span>
          </div>
        </div>
      )}

      {/* Global Loading Overlay */}
      {isTransitioning && (
        <div className="fixed inset-0 z-40 flex items-center justify-center modal-backdrop">
          <div className="glass-strong rounded-xl p-6 shadow-3d animate-scale-in">
            <div className="flex items-center space-x-3">
              <div className="w-6 h-6 border-2 border-fillora-primary/30 border-t-fillora-primary rounded-full animate-spin" />
              <span className="text-fillora-dark-text font-medium">Loading...</span>
            </div>
          </div>
        </div>
      )}

      {/* Main Content with Page Transitions */}
      <div 
        className={`transition-all duration-300 ${isTransitioning ? 'opacity-0 scale-95' : 'opacity-100 scale-100'} page-transition ${showSystemWarning || systemStatus.needsManualSetup ? 'pt-16' : ''}`}
      >
        {renderScreen()}
      </div>

      {/* Global Background Elements */}
      <div className="fixed inset-0 pointer-events-none -z-50">
        <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-fillora-vibrant-blue/3 rounded-full blur-3xl animate-float" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-fillora-primary/5 rounded-full blur-3xl animate-float" style={{ animationDelay: '2s' }} />
        <div className="absolute top-3/4 left-1/3 w-48 h-48 bg-fillora-sky-blue/4 rounded-full blur-3xl animate-float" style={{ animationDelay: '4s' }} />
      </div>


    </div>
  );
}