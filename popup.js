// Chrome Extension Popup Main Application
// Uses original React components and design from App.tsx
// Adapted for Chrome Extension environment with CSP compliance

// Chrome Extension Bridge
const chromeBridge = window.chromeBridge;

// Import React components (adapted for extension)
const { useState, useEffect } = React;

// WelcomeScreen Component (adapted from original)
function WelcomeScreen({ onNavigate, user, session }) {
  const [isLoaded, setIsLoaded] = useState(false);
  const [currentFeature, setCurrentFeature] = useState(0);

  useEffect(() => {
    setIsLoaded(true);
    const interval = setInterval(() => {
      setCurrentFeature((prev) => (prev + 1) % 4);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  const features = [
    {
      icon: '⚡',
      title: 'AI-Powered Automation',
      description: 'Let AI handle your job applications while you focus on what matters',
      color: 'text-fillora-primary',
      bgColor: 'bg-fillora-primary'
    },
    {
      icon: '🎯',
      title: 'Smart Job Matching',
      description: 'Find the perfect opportunities that match your skills and preferences',
      color: 'text-fillora-vibrant-blue',
      bgColor: 'bg-fillora-vibrant-blue'
    },
    {
      icon: '📊',
      title: 'Advanced Analytics',
      description: 'Track your application success rate and optimize your job search',
      color: 'text-fillora-sky-blue',
      bgColor: 'bg-fillora-sky-blue'
    },
    {
      icon: '🛡️',
      title: 'Enterprise Security',
      description: 'Your data is protected with bank-level security and encryption',
      color: 'text-green-500',
      bgColor: 'bg-green-500'
    }
  ];

  const stats = [
    { label: 'Jobs Applied', value: '10,000+', icon: '🎯' },
    { label: 'Success Rate', value: '85%', icon: '📈' },
    { label: 'Time Saved', value: '200hrs', icon: '⏰' },
    { label: 'Happy Users', value: '5,000+', icon: '😊' }
  ];

  return React.createElement('div', {
    className: `min-h-screen relative overflow-hidden transition-all duration-1000 ${isLoaded ? 'animate-fade-in' : 'opacity-0'}`
  }, [
    // Animated Background
    React.createElement('div', {
      key: 'background',
      className: 'fixed inset-0 bg-gradient-to-br from-fillora-primary via-fillora-vibrant-blue to-fillora-sky-blue -z-10'
    }, [
      React.createElement('div', { key: 'overlay', className: 'absolute inset-0 bg-gradient-to-t from-black/20 to-transparent' }),
      React.createElement('div', { key: 'blob1', className: 'absolute top-20 left-20 w-72 h-72 bg-white/10 rounded-full blur-3xl animate-float' }),
      React.createElement('div', { key: 'blob2', className: 'absolute bottom-20 right-20 w-96 h-96 bg-fillora-soft-purple/20 rounded-full blur-3xl animate-float', style: { animationDelay: '1s' } }),
      React.createElement('div', { key: 'blob3', className: 'absolute top-1/2 left-1/3 w-64 h-64 bg-white/15 rounded-full blur-3xl animate-float', style: { animationDelay: '2s' } })
    ]),

    // Main Content
    React.createElement('div', {
      key: 'content',
      className: 'container mx-auto px-6 py-12 relative z-10'
    }, [
      // Hero Section
      React.createElement('div', {
        key: 'hero',
        className: 'text-center mb-16 animate-slide-down'
      }, [
        React.createElement('div', {
          key: 'logo',
          className: 'inline-flex items-center justify-center w-32 h-32 bg-white/20 backdrop-blur-sm rounded-full mb-8 border-2 border-white/30 shadow-2xl'
        }, [
          React.createElement('span', {
            key: 'logo-text',
            className: 'text-6xl font-bold text-white'
          }, 'F')
        ]),
        React.createElement('h1', {
          key: 'title',
          className: 'text-6xl md:text-7xl font-bold text-white mb-6 leading-tight'
        }, [
          'Welcome to ',
          React.createElement('span', {
            key: 'highlight',
            className: 'text-transparent bg-clip-text bg-gradient-to-r from-yellow-300 to-orange-300'
          }, 'Fillora')
        ]),
        React.createElement('p', {
          key: 'subtitle',
          className: 'text-xl md:text-2xl text-white/90 max-w-3xl mx-auto leading-relaxed mb-8'
        }, 'AI-powered job application automation that helps you land your dream job faster. Manage profiles, track applications, and automate your job search.'),
        
        // Action Buttons
        React.createElement('div', {
          key: 'actions',
          className: 'flex flex-col sm:flex-row items-center justify-center gap-4 mb-12'
        }, [
          !user ? React.createElement('button', {
            key: 'signup',
            onClick: () => onNavigate('signup'),
            className: 'inline-flex items-center justify-center px-8 py-4 bg-gradient-to-r from-yellow-400 to-orange-500 text-white font-bold text-lg rounded-2xl shadow-2xl hover:shadow-3d transform hover:-translate-y-2 transition-all duration-300 border-2 border-white/20 backdrop-blur-sm'
          }, [
            React.createElement('span', { key: 'icon', className: 'mr-3 text-2xl' }, '🚀'),
            'Get Started Free'
          ]) : null,
          
          !user ? React.createElement('button', {
            key: 'login',
            onClick: () => onNavigate('login'),
            className: 'inline-flex items-center justify-center px-8 py-4 bg-white/20 backdrop-blur-sm text-white font-bold text-lg rounded-2xl border-2 border-white/30 shadow-xl hover:shadow-2xl transform hover:-translate-y-1 transition-all duration-300'
          }, [
            React.createElement('span', { key: 'icon', className: 'mr-3 text-2xl' }, '🔑'),
            'Sign In'
          ]) : React.createElement('button', {
            key: 'dashboard',
            onClick: () => onNavigate('dashboard'),
            className: 'inline-flex items-center justify-center px-8 py-4 bg-gradient-to-r from-yellow-400 to-orange-500 text-white font-bold text-lg rounded-2xl shadow-2xl hover:shadow-3d transform hover:-translate-y-2 transition-all duration-300 border-2 border-white/20 backdrop-blur-sm'
          }, [
            React.createElement('span', { key: 'icon', className: 'mr-3 text-2xl' }, '🏠'),
            'Go to Dashboard'
          ])
        ])
      ]),

      // Features Grid
      React.createElement('div', {
        key: 'features',
        className: 'grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16'
      }, features.map((feature, index) => 
        React.createElement('div', {
          key: `feature-${index}`,
          className: `glass-card p-6 rounded-2xl border border-white/20 backdrop-blur-sm transition-all duration-500 hover:transform hover:-translate-y-2 hover:shadow-2xl ${currentFeature === index ? 'scale-105 border-fillora-primary/50' : ''}`
        }, [
          React.createElement('div', {
            key: 'icon',
            className: `w-16 h-16 ${bgColor} rounded-2xl flex items-center justify-center mb-4 mx-auto`
          }, [
            React.createElement('span', { key: 'icon-text', className: 'text-3xl' }, feature.icon)
          ]),
          React.createElement('h3', {
            key: 'title',
            className: `text-xl font-bold ${color} mb-2 text-center`
          }, feature.title),
          React.createElement('p', {
            key: 'description',
            className: 'text-white/80 text-center leading-relaxed'
          }, feature.description)
        ])
      )),

      // Stats Section
      React.createElement('div', {
        key: 'stats',
        className: 'grid grid-cols-2 md:grid-cols-4 gap-6 mb-16'
      }, stats.map((stat, index) => 
        React.createElement('div', {
          key: `stat-${index}`,
          className: 'glass-card p-6 rounded-2xl border border-white/20 backdrop-blur-sm text-center'
        }, [
          React.createElement('div', {
            key: 'icon',
            className: 'text-4xl mb-2'
          }, stat.icon),
          React.createElement('div', {
            key: 'value',
            className: 'text-3xl font-bold text-white mb-1'
          }, stat.value),
          React.createElement('div', {
            key: 'label',
            className: 'text-white/70 text-sm'
          }, stat.label)
        ])
      )),

      // CTA Section
      React.createElement('div', {
        key: 'cta',
        className: 'text-center'
      }, [
        React.createElement('p', {
          key: 'trial-text',
          className: 'text-white/80 mb-4 text-lg'
        }, '14-day free trial • No credit card required'),
        React.createElement('div', {
          key: 'trust-badges',
          className: 'flex items-center justify-center space-x-6 text-white/60'
        }, [
          React.createElement('span', { key: 'badge1' }, '🔒 Bank-level Security'),
          React.createElement('span', { key: 'badge2' }, '⚡ 99.9% Uptime'),
          React.createElement('span', { key: 'badge3' }, '🌍 Global CDN')
        ])
      ])
    ])
  ]);
}

// LoginScreen Component (placeholder)
function LoginScreen({ onNavigate }) {
  return React.createElement('div', {
    className: 'min-h-screen bg-fillora-off-white flex items-center justify-center p-6'
  }, [
    React.createElement('div', {
      className: 'bg-white rounded-2xl p-8 shadow-xl max-w-md w-full'
    }, [
      React.createElement('h2', {
        className: 'text-3xl font-bold text-fillora-dark-text mb-6 text-center'
      }, 'Sign In'),
      React.createElement('p', {
        className: 'text-center mb-6'
      }, 'Login functionality coming soon...'),
      React.createElement('button', {
        onClick: () => onNavigate('welcome'),
        className: 'w-full bg-fillora-primary text-white py-3 rounded-xl font-semibold'
      }, 'Back to Welcome')
    ])
  ]);
}

// SignUpScreen Component (placeholder)
function SignUpScreen({ onNavigate }) {
  return React.createElement('div', {
    className: 'min-h-screen bg-fillora-off-white flex items-center justify-center p-6'
  }, [
    React.createElement('div', {
      className: 'bg-white rounded-2xl p-8 shadow-xl max-w-md w-full'
    }, [
      React.createElement('h2', {
        className: 'text-3xl font-bold text-fillora-dark-text mb-6 text-center'
      }, 'Sign Up'),
      React.createElement('p', {
        className: 'text-center mb-6'
      }, 'Registration functionality coming soon...'),
      React.createElement('button', {
        onClick: () => onNavigate('welcome'),
        className: 'w-full bg-fillora-primary text-white py-3 rounded-xl font-semibold'
      }, 'Back to Welcome')
    ])
  ]);
}

// Dashboard Component (placeholder)
function Dashboard({ onNavigate }) {
  return React.createElement('div', {
    className: 'min-h-screen bg-fillora-off-white p-6'
  }, [
    React.createElement('div', {
      className: 'max-w-6xl mx-auto'
    }, [
      React.createElement('h1', {
        className: 'text-4xl font-bold text-fillora-dark-text mb-8'
      }, 'Dashboard'),
      React.createElement('p', {
        className: 'text-lg text-fillora-dark-text-alt mb-6'
      }, 'Dashboard functionality coming soon...'),
      React.createElement('button', {
        onClick: () => onNavigate('welcome'),
        className: 'bg-fillora-primary text-white px-6 py-3 rounded-xl font-semibold'
      }, 'Back to Welcome')
    ])
  ]);
}

// Main App Component (adapted from App.tsx)
function App() {
  const [currentScreen, setCurrentScreen] = useState('welcome');
  const [user, setUser] = useState(null);
  const [isTransitioning, setIsTransitioning] = useState(false);
  const [isInitializing, setIsInitializing] = useState(true);
  const [systemStatus, setSystemStatus] = useState({
    databaseConnected: false,
    backendAvailable: false,
    configurationValid: false,
    warnings: [],
    fallbackMode: false
  });
  const [session, setSession] = useState(null);
  const [showSystemWarning, setShowSystemWarning] = useState(false);

  // Development mode detection
  const isDevelopment = false; // Always false in extension

  // Conditional logging for production
  const devLog = (...args) => {
    if (isDevelopment) {
      console.log(...args);
    }
  };

  const devWarn = (...args) => {
    if (isDevelopment) {
      console.warn(...args);
    }
  };

  const devError = (...args) => {
    if (isDevelopment) {
      console.error(...args);
    }
  };

  // Enhanced system check function
  const performSystemCheck = async () => {
    devLog('🔄 Performing comprehensive system check...');
    
    const warnings = [];
    let configurationValid = true;
    let backendAvailable = false;
    let databaseConnected = false;
    let connectionMessage = '';

    // Check if we're in fallback mode
    const fallbackMode = chromeBridge?.isFallbackMode?.() || false;
    devLog('Fallback mode:', fallbackMode);

    // Check configuration
    if (!chromeBridge?.isSupabaseAvailable?.()) {
      warnings.push('Supabase configuration not available. Running in local mode.');
      configurationValid = false;
    }

    // Add fallback mode warning
    if (fallbackMode) {
      warnings.push(`Running in fallback mode: ${chromeBridge?.getFallbackMessage?.() || 'Data will be stored locally.'}`);
      configurationValid = true; // Allow app to work in fallback mode
    }

    // Check backend availability (non-blocking)
    if (configurationValid && !fallbackMode) {
      try {
        devLog('🔄 Testing backend connectivity...');
        
        // Try to test backend connectivity
        const backendTest = await chromeBridge?.testBackend?.();
        devLog('🧪 Backend test:', backendTest);
        
        if (backendTest?.success) {
          devLog('✅ Backend is accessible');
          backendAvailable = true;
          connectionMessage = 'Backend server is running and accessible';
          
          // Check database connection
          const dbCheck = await chromeBridge?.checkDatabase?.();
          devLog('💾 Database check result:', dbCheck);
          
          if (dbCheck?.success && dbCheck?.connected) {
            devLog('✅ Database is connected and working properly');
            databaseConnected = true;
            connectionMessage = '✅ Backend and Database fully connected to Supabase';
          } else {
            devLog('⚠️ Database connection issue:', dbCheck?.message);
            databaseConnected = false;
            connectionMessage = `Backend connected, but ${dbCheck?.message || 'database check failed'}`;
          }
        } else {
          devLog('⚠️ Backend test failed');
          backendAvailable = false;
          connectionMessage = 'Backend server is not accessible';
        }
      } catch (error) {
        devLog('❌ Backend test error:', error);
        backendAvailable = false;
        connectionMessage = 'Error testing backend connectivity';
      }
    }

    setSystemStatus({
      databaseConnected,
      backendAvailable,
      configurationValid,
      warnings,
      fallbackMode,
      connectionMessage
    });

    return {
      databaseConnected,
      backendAvailable,
      configurationValid,
      warnings,
      fallbackMode
    };
  };

  // Initialize app
  useEffect(() => {
    const initializeApp = async () => {
      try {
        devLog('🚀 Initializing Fillora Chrome Extension...');
        
        // Perform system check
        await performSystemCheck();
        
        // Check for existing session
        const existingSession = await chromeBridge?.getSession?.();
        if (existingSession) {
          setSession(existingSession);
          setUser(existingSession.user);
          
          if (existingSession.user?.hasCompletedOnboarding) {
            setCurrentScreen('dashboard');
          } else {
            setCurrentScreen('onboarding-profile');
          }
        }
        
        setIsInitializing(false);
        devLog('✅ App initialization complete');
      } catch (error) {
        devError('❌ App initialization failed:', error);
        setIsInitializing(false);
      }
    };

    initializeApp();
  }, []);

  // Handle navigation
  const handleNavigate = (screen) => {
    setIsTransitioning(true);
    setTimeout(() => {
      setCurrentScreen(screen);
      setIsTransitioning(false);
    }, 300);
  };

  // Dismiss system warning
  const dismissSystemWarning = () => {
    setShowSystemWarning(false);
  };

  // Render current screen
  const renderScreen = () => {
    switch (currentScreen) {
      case 'welcome':
        return React.createElement(WelcomeScreen, {
          onNavigate: handleNavigate,
          user: user,
          session: session
        });
      case 'login':
        return React.createElement(LoginScreen, {
          onNavigate: handleNavigate
        });
      case 'signup':
        return React.createElement(SignUpScreen, {
          onNavigate: handleNavigate
        });
      case 'dashboard':
        return React.createElement(Dashboard, {
          onNavigate: handleNavigate
        });
      default:
        return React.createElement(WelcomeScreen, {
          onNavigate: handleNavigate,
          user: user,
          session: session
        });
    }
  };

  // Show loading state
  if (isInitializing) {
    return React.createElement('div', {
      className: 'min-h-screen bg-background flex items-center justify-center'
    }, [
      React.createElement('div', {
        key: 'loading-content',
        className: 'text-center'
      }, [
        React.createElement('div', {
          key: 'spinner',
          className: 'w-16 h-16 border-4 border-fillora-primary/30 border-t-fillora-primary rounded-full animate-spin mx-auto mb-4'
        }),
        React.createElement('div', {
          key: 'text',
          className: 'text-fillora-dark-text font-medium'
        }, 'Initializing Fillora...')
      ])
    ]);
  }

  return React.createElement('div', {
    className: 'min-h-screen bg-background overflow-hidden'
  }, [
    // System Warning Banner
    showSystemWarning && systemStatus.warnings.length > 0 ? React.createElement('div', {
      key: 'warning-banner',
      className: `fixed top-0 left-0 right-0 z-50 ${systemStatus.fallbackMode ? 'bg-blue-500' : 'bg-yellow-500'} ${systemStatus.fallbackMode ? 'text-blue-900' : 'text-yellow-900'} p-3`
    }, [
      React.createElement('div', {
        key: 'warning-content',
        className: 'flex items-center justify-between max-w-6xl mx-auto'
      }, [
        React.createElement('div', {
          key: 'warning-text',
          className: 'flex items-center space-x-2'
        }, [
          React.createElement('span', { key: 'icon', className: 'text-lg' }, systemStatus.fallbackMode ? 'ℹ️' : '⚠️'),
          React.createElement('div', { key: 'message' }, [
            React.createElement('span', { key: 'label', className: 'font-medium' }, systemStatus.fallbackMode ? 'Info:' : 'System Warning:'),
            React.createElement('span', { key: 'warning', className: 'ml-2' }, systemStatus.warnings[0])
          ])
        ]),
        React.createElement('button', {
          key: 'dismiss',
          onClick: dismissSystemWarning,
          className: `${systemStatus.fallbackMode ? 'text-blue-900 hover:text-blue-700' : 'text-yellow-900 hover:text-yellow-700'} font-bold text-xl`
        }, '×')
      ])
    ]) : null,

    // Fallback Mode Indicator
    systemStatus.fallbackMode ? React.createElement('div', {
      key: 'fallback-indicator',
      className: 'fixed bottom-4 right-4 z-30 bg-blue-500 text-white px-4 py-2 rounded-lg shadow-lg text-sm'
    }, [
      React.createElement('div', {
        key: 'fallback-content',
        className: 'flex items-center space-x-2'
      }, [
        React.createElement('div', { key: 'pulse', className: 'w-2 h-2 bg-white rounded-full animate-pulse' }),
        React.createElement('span', { key: 'text' }, 'Fallback Mode')
      ])
    ]) : null,

    // Global Loading Overlay
    isTransitioning ? React.createElement('div', {
      key: 'loading-overlay',
      className: 'fixed inset-0 z-40 flex items-center justify-center modal-backdrop'
    }, [
      React.createElement('div', {
        key: 'loading-modal',
        className: 'glass-strong rounded-xl p-6 shadow-3d animate-scale-in'
      }, [
        React.createElement('div', {
          key: 'loading-content',
          className: 'flex items-center space-x-3'
        }, [
          React.createElement('div', { key: 'spinner', className: 'w-6 h-6 border-2 border-fillora-primary/30 border-t-fillora-primary rounded-full animate-spin' }),
          React.createElement('span', { key: 'text', className: 'text-fillora-dark-text font-medium' }, 'Loading...')
        ])
      ])
    ]) : null,

    // Main Content with Page Transitions
    React.createElement('div', {
      key: 'main-content',
      className: `transition-all duration-300 ${isTransitioning ? 'opacity-0 scale-95' : 'opacity-100 scale-100'} page-transition ${showSystemWarning ? 'pt-16' : ''}`
    }, renderScreen()),

    // Global Background Elements
    React.createElement('div', {
      key: 'background-elements',
      className: 'fixed inset-0 pointer-events-none -z-50'
    }, [
      React.createElement('div', { key: 'blob1', className: 'absolute top-1/4 left-1/4 w-64 h-64 bg-fillora-vibrant-blue/3 rounded-full blur-3xl animate-float' }),
      React.createElement('div', { key: 'blob2', className: 'absolute bottom-1/4 right-4 w-96 h-96 bg-fillora-primary/5 rounded-full blur-3xl animate-float', style: { animationDelay: '2s' } }),
      React.createElement('div', { key: 'blob3', className: 'absolute top-3/4 left-1/3 w-48 h-48 bg-fillora-sky-blue/4 rounded-full blur-3xl animate-float', style: { animationDelay: '4s' } })
    ])
  ]);
}

// Mount the app when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
  // Hide loading, show app
  const loadingElement = document.getElementById('popup-loading');
  const appElement = document.getElementById('app');
  
  if (loadingElement) loadingElement.classList.add('hidden');
  if (appElement) appElement.classList.remove('hidden');
  
  // Mount React app
  const root = ReactDOM.createRoot(document.getElementById('app'));
  root.render(React.createElement(App));
}); 