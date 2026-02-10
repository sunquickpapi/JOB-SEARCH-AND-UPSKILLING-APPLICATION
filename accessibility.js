/**
 * JobSeek Accessibility Module - Hover-to-Speech Edition
 * Provides text-to-speech that reads content when cursor hovers over elements
 * Features: Hover-based Text-to-Speech, High Contrast Mode, Screen Reader Support
 */

class AccessibilityManager {
    constructor() {
        this.isEnabled = false;
        this.speechSynthesis = window.speechSynthesis;
        this.currentUtterance = null;
        this.ariaLiveRegion = null;
        this.lastSpokenText = '';
        this.hoverTimeout = null;
        this.listenersAttached = false;
        this.clickListenerAttached = false;

        // Initialize AudioContext for click sounds
        this.audioContext = null;
        this.initAudioContext();
    }

    /**
     * Initialize AudioContext for generating click sounds
     */
    initAudioContext() {
        try {
            // Create AudioContext (with browser prefixes for compatibility)
            const AudioContext = window.AudioContext || window.webkitAudioContext;
            this.audioContext = new AudioContext();
        } catch (e) {
            console.warn('Web Audio API not supported:', e);
        }
    }

    /**
     * Play a click sound when user clicks any element
     */
    playClickSound() {
        if (!this.audioContext) return;

        try {
            // Resume AudioContext if it's suspended (browser autoplay policy)
            if (this.audioContext.state === 'suspended') {
                this.audioContext.resume();
            }

            const now = this.audioContext.currentTime;

            // Create oscillator for the beep sound
            const oscillator = this.audioContext.createOscillator();
            const gainNode = this.audioContext.createGain();

            // Connect nodes
            oscillator.connect(gainNode);
            gainNode.connect(this.audioContext.destination);

            // Configure sound - pleasant beep
            oscillator.frequency.setValueAtTime(800, now); // 800 Hz frequency
            oscillator.type = 'sine'; // Smooth sine wave

            // Configure volume envelope (fade in/out for smooth sound)
            gainNode.gain.setValueAtTime(0, now);
            gainNode.gain.linearRampToValueAtTime(0.3, now + 0.01); // Quick fade in
            gainNode.gain.linearRampToValueAtTime(0, now + 0.1); // Fade out

            // Play the sound
            oscillator.start(now);
            oscillator.stop(now + 0.1); // 100ms duration
        } catch (e) {
            console.warn('Error playing click sound:', e);
        }
    }

    /**
     * Initialize accessibility features based on user preferences
     */
    init() {
        // Check if visual impairment accessibility is enabled
        const disabilityProfile = this.getDisabilityProfile();

        if (disabilityProfile && disabilityProfile.includes('visual')) {
            this.enable();
        }

        // Create ARIA live region for screen reader announcements
        this.createAriaLiveRegion();

        // Listen for accessibility preference changes
        window.addEventListener('storage', (e) => {
            if (e.key === 'disabilityProfile') {
                const profile = JSON.parse(e.newValue || '[]');
                if (profile.includes('visual')) {
                    this.enable();
                } else {
                    this.disable();
                }
            }
        });

        // Listen for BroadcastChannel updates (same-tab updates)
        try {
            const accessibilityChannel = new BroadcastChannel('accessibilityChannel');
            accessibilityChannel.addEventListener('message', (event) => {
                if (event.data.type === 'accessibilityToggle') {
                    if (event.data.enabled) {
                        this.enable();
                    } else {
                        this.disable();
                    }
                }
            });
        } catch (e) {
            // BroadcastChannel not supported
        }
    }

    /**
     * Get disability profile from localStorage
     */
    getDisabilityProfile() {
        const profile = localStorage.getItem('disabilityProfile');
        return profile ? JSON.parse(profile) : [];
    }

    /**
     * Enable all accessibility features
     */
    enable() {
        const wasAlreadyEnabled = this.isEnabled;

        this.isEnabled = true;
        localStorage.setItem('accessibilityEnabled', 'true');

        // Enable high contrast mode
        this.enableHighContrast();

        // Always setup hover-to-speech (needed for new page loads with new DOM)
        this.setupHoverToSpeech();

        // Setup click sounds
        this.setupClickSounds();

        // Setup touch enhancements (only once)
        if (!wasAlreadyEnabled) {
            this.setupTouchEnhancements();
        }

        // Announce activation (only on first enable)
        if (!wasAlreadyEnabled) {
            this.announce('Accessibility features enabled. Hover your cursor over any text or button to hear it read aloud. Click sounds are active.');
        }

        console.log('✓ Accessibility features enabled - Hover-to-Speech and Click Sounds active');
    }

    /**
     * Disable accessibility features
     */
    disable() {
        if (!this.isEnabled) return;

        this.isEnabled = false;
        localStorage.setItem('accessibilityEnabled', 'false');

        // Disable high contrast mode
        this.disableHighContrast();

        // Stop any ongoing speech
        this.stopSpeaking();

        // Remove hover listeners
        this.removeHoverListeners();

        // Remove click sound listeners
        this.removeClickSounds();

        console.log('✓ Accessibility features disabled');
    }

    /**
     * Create ARIA live region for screen reader announcements
     */
    createAriaLiveRegion() {
        if (this.ariaLiveRegion) return;

        this.ariaLiveRegion = document.createElement('div');
        this.ariaLiveRegion.setAttribute('role', 'status');
        this.ariaLiveRegion.setAttribute('aria-live', 'polite');
        this.ariaLiveRegion.setAttribute('aria-atomic', 'true');
        this.ariaLiveRegion.className = 'sr-only';
        this.ariaLiveRegion.style.position = 'absolute';
        this.ariaLiveRegion.style.left = '-10000px';
        this.ariaLiveRegion.style.width = '1px';
        this.ariaLiveRegion.style.height = '1px';
        this.ariaLiveRegion.style.overflow = 'hidden';

        document.body.appendChild(this.ariaLiveRegion);
    }

    /**
     * Announce message to screen readers
     * @param {string} message - Message to announce
     * @param {boolean} interrupt - Whether to interrupt current speech
     */
    announce(message, interrupt = false) {
        if (!this.ariaLiveRegion) {
            this.createAriaLiveRegion();
        }

        // Update ARIA live region
        this.ariaLiveRegion.textContent = message;

        // Also speak the message if accessibility is enabled
        if (this.isEnabled) {
            this.speak(message, interrupt);
        }
    }

    /**
     * Speak text using Web Speech API
     * @param {string} text - Text to speak
     * @param {boolean} interrupt - Whether to interrupt current speech
     */
    speak(text, interrupt = false) {
        if (!this.isEnabled || !this.speechSynthesis) return;
        if (!text || text.trim() === '') return;

        // Don't repeat the same text
        if (text === this.lastSpokenText && !interrupt) return;
        this.lastSpokenText = text;

        // Stop current speech if interrupting
        if (interrupt && this.speechSynthesis.speaking) {
            this.speechSynthesis.cancel();
        }

        // Create new utterance
        const utterance = new SpeechSynthesisUtterance(text);
        utterance.rate = 1.0;
        utterance.pitch = 1.0;
        utterance.volume = 1.0;

        // Use a clear, natural voice if available
        const voices = this.speechSynthesis.getVoices();
        const preferredVoice = voices.find(voice =>
            voice.lang.startsWith('en') && voice.name.includes('Natural')
        ) || voices.find(voice => voice.lang.startsWith('en'));

        if (preferredVoice) {
            utterance.voice = preferredVoice;
        }

        this.currentUtterance = utterance;
        this.speechSynthesis.speak(utterance);
    }

    /**
     * Stop current speech
     */
    stopSpeaking() {
        if (this.speechSynthesis && this.speechSynthesis.speaking) {
            this.speechSynthesis.cancel();
        }
        this.lastSpokenText = '';
    }

    /**
     * Enable high contrast mode
     */
    enableHighContrast() {
        document.body.classList.add('accessibility-high-contrast');
        localStorage.setItem('highContrastMode', 'true');
    }

    /**
     * Disable high contrast mode
     */
    disableHighContrast() {
        document.body.classList.remove('accessibility-high-contrast');
        localStorage.setItem('highContrastMode', 'false');
    }

    /**
     * Setup hover-to-speech for all interactive and text elements
     */
    setupHoverToSpeech() {
        // Remove old listeners first to prevent duplicates
        if (this.listenersAttached) {
            this.removeHoverListeners();
        }

        // Target all interactive and readable elements
        const selectors = [
            'button',
            'a',
            'input',
            'select',
            'textarea',
            'h1', 'h2', 'h3', 'h4', 'h5', 'h6',
            'p',
            'label',
            'span',
            'div.job-card',
            'div.course-card',
            'li',
            '[role="button"]',
            '[tabindex="0"]'
        ].join(', ');

        const elements = document.querySelectorAll(selectors);

        elements.forEach(element => {
            // Store bound functions so we can remove them later
            if (!element._hoverHandler) {
                element._hoverHandler = (e) => this.handleHover(e.target);
                element._hoverEndHandler = () => this.handleHoverEnd();
                element._focusHandler = (e) => this.handleFocus(e.target);
            }

            // Add hover listener
            element.addEventListener('mouseenter', element._hoverHandler);
            element.addEventListener('mouseleave', element._hoverEndHandler);

            // Also add focus listener for keyboard users
            element.addEventListener('focus', element._focusHandler);
        });

        this.listenersAttached = true;
        console.log(`✓ Hover-to-speech enabled for ${elements.length} elements`);
    }

    /**
     * Handle hover event
     */
    handleHover(element) {
        if (!this.isEnabled) return;

        // Clear any pending hover timeout
        if (this.hoverTimeout) {
            clearTimeout(this.hoverTimeout);
        }

        // Add small delay to avoid speaking on quick mouse movements
        this.hoverTimeout = setTimeout(() => {
            const textToSpeak = this.getElementText(element);
            if (textToSpeak) {
                this.speak(textToSpeak, true);
            }
        }, 200); // 200ms delay
    }

    /**
     * Handle hover end event
     */
    handleHoverEnd() {
        // Clear pending hover timeout
        if (this.hoverTimeout) {
            clearTimeout(this.hoverTimeout);
            this.hoverTimeout = null;
        }
    }

    /**
     * Handle focus event
     */
    handleFocus(element) {
        if (!this.isEnabled) return;

        const textToSpeak = this.getElementText(element);
        if (textToSpeak) {
            this.speak(textToSpeak, true);
        }
    }

    /**
     * Get readable text from an element
     */
    getElementText(element) {
        // Priority order for getting text
        const text =
            element.getAttribute('aria-label') ||
            element.getAttribute('title') ||
            element.getAttribute('placeholder') ||
            element.getAttribute('alt') ||
            element.textContent?.trim() ||
            '';

        // Clean up the text
        return text.replace(/\s+/g, ' ').trim().substring(0, 200); // Limit to 200 chars
    }

    /**
     * Remove hover listeners
     */
    removeHoverListeners() {
        const selectors = [
            'button', 'a', 'input', 'select', 'textarea',
            'h1', 'h2', 'h3', 'h4', 'h5', 'h6', 'p', 'label', 'span',
            'div.job-card', 'div.course-card', 'li',
            '[role="button"]', '[tabindex="0"]'
        ].join(', ');

        const elements = document.querySelectorAll(selectors);
        elements.forEach(element => {
            if (element._hoverHandler) {
                element.removeEventListener('mouseenter', element._hoverHandler);
                element.removeEventListener('mouseleave', element._hoverEndHandler);
                element.removeEventListener('focus', element._focusHandler);
            }
        });

        this.listenersAttached = false;
    }

    /**
     * Setup click sounds for all elements
     */
    setupClickSounds() {
        if (this.clickListenerAttached) return;

        // Store bound function so we can remove it later
        this._clickSoundHandler = (e) => {
            if (this.isEnabled) {
                this.playClickSound();
            }
        };

        // Add click listener to document (not body) to catch ALL clicks
        // Use capture phase (true) to intercept clicks before they can be stopped
        document.addEventListener('click', this._clickSoundHandler, true);

        // Also listen for mousedown as a backup for elements that prevent click events
        this._mousedownSoundHandler = (e) => {
            if (this.isEnabled && e.button === 0) { // Only left click
                // Small delay to avoid double-beep if click event also fires
                if (this._lastClickTime && Date.now() - this._lastClickTime < 100) {
                    return;
                }
                this._lastClickTime = Date.now();
                this.playClickSound();
            }
        };

        document.addEventListener('mousedown', this._mousedownSoundHandler, true);

        this.clickListenerAttached = true;
        console.log('✓ Click sounds enabled on all elements');
    }

    /**
     * Remove click sound listeners
     */
    removeClickSounds() {
        if (!this.clickListenerAttached) return;

        if (this._clickSoundHandler) {
            document.removeEventListener('click', this._clickSoundHandler, true);
        }

        if (this._mousedownSoundHandler) {
            document.removeEventListener('mousedown', this._mousedownSoundHandler, true);
        }

        this.clickListenerAttached = false;
        console.log('✓ Click sounds disabled');
    }

    /**
     * Setup touch enhancements for mobile devices
     */
    setupTouchEnhancements() {
        // Increase touch target sizes
        const style = document.createElement('style');
        style.textContent = `
            .accessibility-high-contrast button,
            .accessibility-high-contrast a,
            .accessibility-high-contrast input,
            .accessibility-high-contrast select {
                min-height: 44px !important;
                min-width: 44px !important;
                padding: 12px !important;
            }
        `;
        document.head.appendChild(style);
    }

    /**
     * Announce button click
     */
    announceButtonClick(buttonText) {
        this.announce(`${buttonText} button activated`);
    }

    /**
     * Announce navigation
     */
    announceNavigation(destination) {
        this.announce(`Navigating to ${destination}`);
    }

    /**
     * Announce form submission
     */
    announceFormSubmission(formName) {
        this.announce(`${formName} submitted successfully`);
    }

    /**
     * Announce error
     */
    announceError(errorMessage) {
        this.announce(`Error: ${errorMessage}`, true);
    }

    /**
     * Announce success
     */
    announceSuccess(successMessage) {
        this.announce(`Success: ${successMessage}`);
    }
}

// Create global instance
const accessibilityManager = new AccessibilityManager();

// Initialize on DOM ready
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => {
        accessibilityManager.init();
    });
} else {
    accessibilityManager.init();
}

// Export for use in other scripts
window.accessibilityManager = accessibilityManager;
