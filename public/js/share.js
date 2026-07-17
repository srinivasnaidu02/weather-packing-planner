/**
 * Social Sharing & Toast Notification Module
 * Manages modal visibility, pre-written messages formatting, and popups.
 */

// ========== STATE CONTROL ==========
let currentShareMessage = '';

/**
 * Open the share modal and update details preview
 * @param {Object} weatherData - Formatted current weather data
 * @param {String} unit - Temperature unit ('C' or 'F')
 */
function openShareModal(weatherData, unit = 'C') {
    const modal = document.getElementById('shareModal');
    const preview = document.getElementById('sharePreview');
    
    if (!modal || !weatherData) return;

    // Construct the standard message
    const tempText = `${weatherData.temperature}°${unit}`;
    const conditionText = weatherData.description;
    const cityNameText = `${weatherData.city}, ${weatherData.country}`;
    const pageUrl = window.location.origin;

    currentShareMessage = `🌦️ Weather in ${cityNameText}: ${tempText} and ${conditionText}. Check it out on Weather & Packing Planner!`;
    
    // Display in preview box
    if (preview) {
        preview.textContent = `${currentShareMessage} ${pageUrl}`;
    }

    // Show modal and update access descriptors
    modal.classList.remove('hidden');
    modal.setAttribute('aria-hidden', 'false');
    
    // Focus close button
    const closeBtn = document.getElementById('shareCloseBtn');
    if (closeBtn) closeBtn.focus();

    console.log('📤 Share Modal opened');
}

/**
 * Close the share modal
 */
function closeShareModal() {
    const modal = document.getElementById('shareModal');
    if (modal) {
        modal.classList.add('hidden');
        modal.setAttribute('aria-hidden', 'true');
    }
}

// ========== SHARE PLATFORMS ACTIONS ==========

function shareOnTwitter() {
    const text = `${currentShareMessage} ${window.location.origin}`;
    const url = `https://twitter.com/intent/tweet?text=${encodeURIComponent(text)}`;
    window.open(url, '_blank', 'noopener,noreferrer');
}

function shareOnFacebook() {
    const url = `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(window.location.origin)}&quote=${encodeURIComponent(currentShareMessage)}`;
    window.open(url, '_blank', 'noopener,noreferrer');
}

function shareOnWhatsapp() {
    const text = `${currentShareMessage} ${window.location.origin}`;
    const url = `https://api.whatsapp.com/send?text=${encodeURIComponent(text)}`;
    window.open(url, '_blank', 'noopener,noreferrer');
}

async function copyShareTextToClipboard() {
    const fullText = `${currentShareMessage} ${window.location.origin}`;
    try {
        await navigator.clipboard.writeText(fullText);
        showToast('success', '📋 Copied share link to clipboard!');
        closeShareModal();
    } catch (err) {
        showToast('error', '❌ Failed to copy to clipboard.');
        console.error('Clipboard copy failed:', err);
    }
}

// ========== TOAST NOTIFICATION MODULE ==========

/**
 * Display a toast notification popup
 * @param {String} type - 'success' or 'error'
 * @param {String} message - Message text to display
 */
function showToast(type, message) {
    const container = document.getElementById('toastContainer');
    if (!container) return;

    // Create toast box
    const toast = document.createElement('div');
    toast.className = `toast ${type}`;
    toast.textContent = message;

    // Append to wrapper container
    container.appendChild(toast);

    // Auto-dismiss after 3s
    setTimeout(() => {
        toast.style.opacity = '0';
        setTimeout(() => {
            toast.remove();
        }, 300);
    }, 3000);
}

// ========== INITIALIZE EVENT BINDINGS ==========
document.addEventListener('DOMContentLoaded', () => {
    const modal = document.getElementById('shareModal');
    const closeBtn = document.getElementById('shareCloseBtn');
    
    // Social buttons bindings
    const twitterBtn = document.getElementById('shareTwitter');
    const facebookBtn = document.getElementById('shareFacebook');
    const whatsappBtn = document.getElementById('shareWhatsapp');
    const copyBtn = document.getElementById('shareCopy');

    if (closeBtn) closeBtn.addEventListener('click', closeShareModal);
    
    // Close modal if clicking overlay background
    if (modal) {
        modal.addEventListener('click', (e) => {
            if (e.target === modal) {
                closeShareModal();
            }
        });
    }

    // Modal key escapes
    window.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && modal && !modal.classList.contains('hidden')) {
            closeShareModal();
        }
    });

    if (twitterBtn) twitterBtn.addEventListener('click', shareOnTwitter);
    if (facebookBtn) facebookBtn.addEventListener('click', shareOnFacebook);
    if (whatsappBtn) whatsappBtn.addEventListener('click', shareOnWhatsapp);
    if (copyBtn) copyBtn.addEventListener('click', copyShareTextToClipboard);
});
