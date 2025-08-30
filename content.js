// Fillora Content Script
// Runs on job board websites to integrate with the extension

(function() {
  'use strict';

  console.log('🚀 Fillora Content Script loaded');

  // Content script configuration
  const config = {
    selectors: {
      // LinkedIn selectors
      linkedin: {
        jobTitle: '.job-details-jobs-unified-top-card__job-title',
        company: '.job-details-jobs-unified-top-card__company-name',
        location: '.job-details-jobs-unified-top-card__bullet',
        applyButton: '.jobs-apply-button',
        jobDescription: '.jobs-description__content'
      },
      // Indeed selectors
      indeed: {
        jobTitle: '[data-testid="jobsearch-JobInfoHeader-title"]',
        company: '[data-testid="jobsearch-JobInfoHeader-companyName"]',
        location: '[data-testid="jobsearch-JobInfoHeader-locationText"]',
        applyButton: '[data-testid="indeed-apply-button"]',
        jobDescription: '#jobDescriptionText'
      },
      // Glassdoor selectors
      glassdoor: {
        jobTitle: '.job-title',
        company: '.employer-name',
        location: '.location',
        applyButton: '.apply-button',
        jobDescription: '.jobDescriptionContent'
      }
    }
  };

  // Detect current job board
  function detectJobBoard() {
    const hostname = window.location.hostname;
    if (hostname.includes('linkedin.com')) return 'linkedin';
    if (hostname.includes('indeed.com')) return 'indeed';
    if (hostname.includes('glassdoor.com')) return 'glassdoor';
    if (hostname.includes('monster.com')) return 'monster';
    return null;
  }

  // Extract job information from the current page
  function extractJobInfo() {
    const jobBoard = detectJobBoard();
    if (!jobBoard) return null;

    const selectors = config.selectors[jobBoard];
    if (!selectors) return null;

    try {
      const jobInfo = {
        jobBoard: jobBoard,
        url: window.location.href,
        title: '',
        company: '',
        location: '',
        description: '',
        extractedAt: new Date().toISOString()
      };

      // Extract job title
      const titleElement = document.querySelector(selectors.jobTitle);
      if (titleElement) {
        jobInfo.title = titleElement.textContent.trim();
      }

      // Extract company name
      const companyElement = document.querySelector(selectors.company);
      if (companyElement) {
        jobInfo.company = companyElement.textContent.trim();
      }

      // Extract location
      const locationElement = document.querySelector(selectors.location);
      if (locationElement) {
        jobInfo.location = locationElement.textContent.trim();
      }

      // Extract job description
      const descriptionElement = document.querySelector(selectors.jobDescription);
      if (descriptionElement) {
        jobInfo.description = descriptionElement.textContent.trim().substring(0, 1000);
      }

      return jobInfo;
    } catch (error) {
      console.error('Error extracting job info:', error);
      return null;
    }
  }

  // Add Fillora integration button to job pages
  function addFilloraButton() {
    const jobBoard = detectJobBoard();
    if (!jobBoard) return;

    const selectors = config.selectors[jobBoard];
    if (!selectors || !selectors.applyButton) return;

    // Check if button already exists
    if (document.querySelector('.fillora-integration-btn')) return;

    const applyButton = document.querySelector(selectors.applyButton);
    if (!applyButton) return;

    // Create Fillora button
    const filloraBtn = document.createElement('button');
    filloraBtn.className = 'fillora-integration-btn';
    filloraBtn.innerHTML = `
      <span style="
        display: inline-flex;
        align-items: center;
        gap: 6px;
        background: linear-gradient(135deg, #3D3BFF 0%, #4E9FFF 100%);
        color: white;
        padding: 8px 16px;
        border: none;
        border-radius: 6px;
        font-size: 14px;
        font-weight: 500;
        cursor: pointer;
        margin-left: 12px;
        box-shadow: 0 2px 8px rgba(61, 59, 255, 0.3);
        transition: all 0.2s ease;
      ">
        <span style="font-size: 16px;">🚀</span>
        Fillora
      </span>
    `;

    // Add hover effects
    filloraBtn.addEventListener('mouseenter', () => {
      filloraBtn.style.transform = 'translateY(-1px)';
      filloraBtn.style.boxShadow = '0 4px 12px rgba(61, 59, 255, 0.4)';
    });

    filloraBtn.addEventListener('mouseleave', () => {
      filloraBtn.style.transform = 'translateY(0)';
      filloraBtn.style.boxShadow = '0 2px 8px rgba(61, 59, 255, 0.3)';
    });

    // Add click handler
    filloraBtn.addEventListener('click', () => {
      const jobInfo = extractJobInfo();
      if (jobInfo) {
        // Send message to extension
        chrome.runtime.sendMessage({
          action: 'openFillora',
          jobInfo: jobInfo
        });
      }
    });

    // Insert button after apply button
    applyButton.parentNode.insertBefore(filloraBtn, applyButton.nextSibling);
  }

  // Listen for messages from the extension
  chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
    if (message.action === 'extractJobInfo') {
      const jobInfo = extractJobInfo();
      sendResponse({ success: true, jobInfo: jobInfo });
    }
  });

  // Initialize content script
  function init() {
    // Wait for page to load
    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', addFilloraButton);
    } else {
      addFilloraButton();
    }

    // Watch for dynamic content changes
    const observer = new MutationObserver((mutations) => {
      mutations.forEach((mutation) => {
        if (mutation.type === 'childList') {
          // Check if we need to add the button again
          setTimeout(addFilloraButton, 100);
        }
      });
    });

    observer.observe(document.body, {
      childList: true,
      subtree: true
    });
  }

  // Start the content script
  init();

})();
