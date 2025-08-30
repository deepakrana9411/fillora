// Fillora Background Service Worker
// Handles background tasks and extension lifecycle

// Extension installation and setup
chrome.runtime.onInstalled.addListener((details) => {
  console.log('🚀 Fillora Chrome Extension installed:', details.reason);
  
  if (details.reason === 'install') {
    // First time installation
    console.log('🎉 Welcome to Fillora! Setting up your extension...');
    
    // Set default settings
    chrome.storage.local.set({
      fillora_settings: {
        version: '1.0.0',
        installedAt: new Date().toISOString(),
        features: {
          jobExtraction: true,
          autoFill: false,
          notifications: true
        }
      }
    });
  } else if (details.reason === 'update') {
    // Extension updated
    console.log('🔄 Fillora updated to version:', chrome.runtime.getManifest().version);
    
    // Update settings
    chrome.storage.local.get(['fillora_settings'], (result) => {
      if (result.fillora_settings) {
        result.fillora_settings.version = chrome.runtime.getManifest().version;
        result.fillora_settings.updatedAt = new Date().toISOString();
        chrome.storage.local.set({ fillora_settings: result.fillora_settings });
      }
    });
  }
});

// Handle messages from content scripts and popup
chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
  console.log('📨 Background received message:', message);
  
  switch (message.action) {
    case 'openFillora':
      handleOpenFillora(message.jobInfo, sender.tab);
      break;
      
    case 'extractJobInfo':
      handleExtractJobInfo(sender.tab, sendResponse);
      return true; // Keep message channel open for async response
      
    case 'getSettings':
      handleGetSettings(sendResponse);
      return true;
      
    case 'updateSettings':
      handleUpdateSettings(message.settings, sendResponse);
      return true;
      
    case 'getJobHistory':
      handleGetJobHistory(sendResponse);
      return true;
      
    case 'saveJobApplication':
      handleSaveJobApplication(message.jobInfo, sendResponse);
      return true;
      
    default:
      console.log('❓ Unknown message action:', message.action);
      sendResponse({ success: false, error: 'Unknown action' });
  }
});

// Handle opening Fillora from job board
async function handleOpenFillora(jobInfo, tab) {
  try {
    console.log('🚀 Opening Fillora for job:', jobInfo);
    
    // Save job info to storage
    await chrome.storage.local.set({
      [`fillora_job_${Date.now()}`]: {
        ...jobInfo,
        savedAt: new Date().toISOString()
      }
    });
    
    // Send notification
    if (chrome.notifications) {
      chrome.notifications.create({
        type: 'basic',
        iconUrl: 'icons/icon48.svg',
        title: 'Fillora - Job Saved',
        message: `Job "${jobInfo.title}" at ${jobInfo.company} has been saved to Fillora.`
      });
    }
    
  } catch (error) {
    console.error('❌ Error opening Fillora:', error);
  }
}

// Handle job info extraction request
async function handleExtractJobInfo(tab, sendResponse) {
  try {
    console.log('🔍 Extracting job info from tab:', tab.id);
    
    // Execute content script to extract job info
    const results = await chrome.scripting.executeScript({
      target: { tabId: tab.id },
      function: () => {
        // This function runs in the page context
        return window.extractJobInfo ? window.extractJobInfo() : null;
      }
    });
    
    if (results && results[0] && results[0].result) {
      sendResponse({ success: true, jobInfo: results[0].result });
    } else {
      sendResponse({ success: false, error: 'No job info found' });
    }
    
  } catch (error) {
    console.error('❌ Error extracting job info:', error);
    sendResponse({ success: false, error: error.message });
  }
}

// Handle settings retrieval
async function handleGetSettings(sendResponse) {
  try {
    const result = await chrome.storage.local.get(['fillora_settings']);
    sendResponse({ success: true, settings: result.fillora_settings || {} });
  } catch (error) {
    console.error('❌ Error getting settings:', error);
    sendResponse({ success: false, error: error.message });
  }
}

// Handle settings update
async function handleUpdateSettings(settings, sendResponse) {
  try {
    await chrome.storage.local.set({ fillora_settings: settings });
    sendResponse({ success: true });
  } catch (error) {
    console.error('❌ Error updating settings:', error);
    sendResponse({ success: false, error: error.message });
  }
}

// Handle job history retrieval
async function handleGetJobHistory(sendResponse) {
  try {
    const result = await chrome.storage.local.get(null);
    const jobKeys = Object.keys(result).filter(key => key.startsWith('fillora_job_'));
    const jobs = jobKeys.map(key => result[key]).sort((a, b) => 
      new Date(b.savedAt) - new Date(a.savedAt)
    );
    
    sendResponse({ success: true, jobs: jobs });
  } catch (error) {
    console.error('❌ Error getting job history:', error);
    sendResponse({ success: false, error: error.message });
  }
}

// Handle job application save
async function handleSaveJobApplication(jobInfo, sendResponse) {
  try {
    const jobKey = `fillora_job_${Date.now()}`;
    await chrome.storage.local.set({
      [jobKey]: {
        ...jobInfo,
        status: 'saved',
        savedAt: new Date().toISOString()
      }
    });
    
    sendResponse({ success: true, jobKey: jobKey });
  } catch (error) {
    console.error('❌ Error saving job application:', error);
    sendResponse({ success: false, error: error.message });
  }
}

// Handle tab updates (for job board detection)
chrome.tabs.onUpdated.addListener((tabId, changeInfo, tab) => {
  if (changeInfo.status === 'complete' && tab.url) {
    // Check if this is a job board
    const jobBoards = ['linkedin.com', 'indeed.com', 'glassdoor.com', 'monster.com'];
    const isJobBoard = jobBoards.some(board => tab.url.includes(board));
    
    if (isJobBoard) {
      console.log('🔍 Job board detected:', tab.url);
      
      // Inject content script if not already injected
      chrome.scripting.executeScript({
        target: { tabId: tabId },
        files: ['content.js']
      }).catch(error => {
        // Content script might already be injected
        console.log('Content script injection skipped:', error.message);
      });
    }
  }
});

// Handle context menu creation
chrome.runtime.onInstalled.addListener(() => {
  chrome.contextMenus.create({
    id: 'fillora-extract-job',
    title: 'Extract Job with Fillora',
    contexts: ['page'],
    documentUrlPatterns: [
      '*://*.linkedin.com/*',
      '*://*.indeed.com/*',
      '*://*.glassdoor.com/*',
      '*://*.monster.com/*'
    ]
  });
  
  chrome.contextMenus.create({
    id: 'fillora-open',
    title: 'Open Fillora',
    contexts: ['action']
  });
});

// Handle context menu clicks
chrome.contextMenus.onClicked.addListener((info, tab) => {
  switch (info.menuItemId) {
    case 'fillora-extract-job':
      handleExtractJobInfo(tab, (response) => {
        if (response.success) {
          handleOpenFillora(response.jobInfo, tab);
        }
      });
      break;
      
    case 'fillora-open':
      // Open popup by clicking the action button
      chrome.action.openPopup();
      break;
  }
});

// Handle storage changes
chrome.storage.onChanged.addListener((changes, namespace) => {
  console.log('💾 Storage changed:', changes, namespace);
  
  // Notify popup of storage changes
  chrome.runtime.sendMessage({
    action: 'storageChanged',
    changes: changes,
    namespace: namespace
  }).catch(() => {
    // Popup might not be open, ignore error
  });
});

// Handle extension startup
chrome.runtime.onStartup.addListener(() => {
  console.log('🚀 Fillora extension starting up...');
  
  // Initialize any startup tasks
  chrome.storage.local.get(['fillora_settings'], (result) => {
    if (!result.fillora_settings) {
      // Set default settings if none exist
      chrome.storage.local.set({
        fillora_settings: {
          version: '1.0.0',
          installedAt: new Date().toISOString(),
          features: {
            jobExtraction: true,
            autoFill: false,
            notifications: true
          }
        }
      });
    }
  });
});

// Handle extension shutdown
chrome.runtime.onSuspend.addListener(() => {
  console.log('🔄 Fillora extension suspending...');
  
  // Clean up any resources
  // Note: Service workers are automatically cleaned up
});

console.log('🚀 Fillora Background Service Worker initialized'); 