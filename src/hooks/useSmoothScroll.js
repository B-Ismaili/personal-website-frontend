import { useCallback } from 'react';

export const useSmoothScroll = () => {
  const scrollToElement = useCallback((selector, options = {}) => {
    const defaultOptions = {
      behavior: 'smooth',
      block: 'start',
      inline: 'nearest',
      retryDelay: 150,
      maxRetries: 5,
      offset: 100 // Increased offset for better spacing
    };

    const config = { ...defaultOptions, ...options };

    const attemptScroll = (retryCount = 0) => {
      const element = document.querySelector(selector);
      
      if (element) {
        console.log(`Found element: ${selector}`);
        
        // Get the element's position
        const elementRect = element.getBoundingClientRect();
        const elementTop = elementRect.top + window.pageYOffset;
        
        // Calculate the target position with offset
        const targetPosition = Math.max(0, elementTop - config.offset);
        
        console.log(`Element top: ${elementTop}, Target position: ${targetPosition}, Offset: ${config.offset}`);
        console.log(`Current scroll position: ${window.pageYOffset}`);
        
        // Use a more reliable scroll method
        const scrollToPosition = () => {
          window.scrollTo({
            top: targetPosition,
            behavior: config.behavior
          });
        };

        // If we're already close to the target, scroll immediately
        if (Math.abs(window.pageYOffset - targetPosition) < 50) {
          scrollToPosition();
        } else {
          // Otherwise, use a small delay to ensure DOM is ready
          setTimeout(scrollToPosition, 50);
        }
        
        return true;
      } else if (retryCount < config.maxRetries) {
        console.warn(`Element ${selector} not found, retrying... (${retryCount + 1}/${config.maxRetries})`);
        setTimeout(() => {
          attemptScroll(retryCount + 1);
        }, config.retryDelay * (retryCount + 1));
      } else {
        console.error(`Element ${selector} not found after ${config.maxRetries} attempts`);
        return false;
      }
    };

    // Start the scroll attempt
    return attemptScroll();
  }, []);

  return { scrollToElement };
};
