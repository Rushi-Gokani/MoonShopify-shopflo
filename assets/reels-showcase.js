/**
 * Reels Showcase Section JavaScript - Simplified and Fixed
 * Basic video functionality without layout conflicts
 */

class ReelsShowcase {
  constructor(container) {
    this.container = container;
    this.muteButtons = this.container.querySelectorAll('.reels-mute-btn');
    this.playButtons = this.container.querySelectorAll('.reels-play-btn');

    this.init();
  }

  init() {
    this.setupMuteButtons();
    this.setupPlayButtons();
  } 

  setupMuteButtons() {
    this.muteButtons.forEach(button => {
      button.addEventListener('click', this.handleMuteToggle.bind(this));
    });
  }

  setupPlayButtons() {
    this.playButtons.forEach(button => {
      button.addEventListener('click', this.handlePlayClick.bind(this));
    });
  }

  handleMuteToggle(event) {
    event.preventDefault();
    event.stopPropagation();

    const button = event.currentTarget;
    const videoId = button.dataset.videoId;

    // Find the video element in the same container
    const container = button.closest('.reels-showcase-video');
    const video = container.querySelector('video');

    if (!video) return;

    const isMuted = video.muted;
    video.muted = !isMuted;

    const muteIcon = button.querySelector('.reels-mute-icon');
    const unmuteIcon = button.querySelector('.reels-unmute-icon');

    if (video.muted) {
      muteIcon.classList.remove('hidden');
      unmuteIcon.classList.add('hidden');
    } else {
      muteIcon.classList.add('hidden');
      unmuteIcon.classList.remove('hidden');
    }
  }

  handlePlayClick(event) {
    event.preventDefault();
    event.stopPropagation();

    const button = event.currentTarget;
    const iframe = button.nextElementSibling;

    if (!iframe || !iframe.src) return;

    // Hide play button
    button.classList.add('hidden');

    // Enable autoplay in iframe URL
    const currentSrc = iframe.src;
    const newSrc = currentSrc.includes('autoplay=1') ? currentSrc :
                   currentSrc + (currentSrc.includes('?') ? '&autoplay=1' : '?autoplay=1');

    iframe.src = newSrc;
  }
}

// Initialize ReelsShowcase sections when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
  const reelsSections = document.querySelectorAll('.reels-showcase-section');

  reelsSections.forEach(section => {
    new ReelsShowcase(section);
  });
});

// Support for section rendering in Shopify Theme Editor
document.addEventListener('shopify:section:load', (event) => {
  const section = event.target;

  if (section.classList.contains('reels-showcase-section')) {
    new ReelsShowcase(section);
  }
});

// Export for potential external use
window.ReelsShowcase = ReelsShowcase;