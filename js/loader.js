/**
 * ARBAB WEBSITE - LOADER SCRIPT
 * Handles premium loader fade-out animation
 */

window.addEventListener('load', () => {
  const loader = document.querySelector('.loader-wrapper');
  
  if (loader) {
    // Wait for 500ms to show the loader
    setTimeout(() => {
      // Fade out the loader
      loader.style.opacity = '0';
      
      // Remove from DOM after fade transition
      setTimeout(() => {
        loader.style.display = 'none';
      }, 500);
    }, 500);
  }
});
