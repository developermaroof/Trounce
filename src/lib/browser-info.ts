/**
 * Browser information utility for capturing client-side browser details
 * This data is sent to the backend during login for tracking and analytics
 */

export interface BrowserInfo {
  browserName: string;
  browserVersion: string;
  osName: string;
  osVersion: string;
  deviceType: string;
  userAgent: string;
  screenResolution: string;
  timezone: string;
  language: string;
  platform: string;
}

/**
 * Detects the browser name and version from user agent
 */
function getBrowserInfo(): { name: string; version: string } {
  const userAgent = navigator.userAgent;

  // Chrome
  if (userAgent.includes("Chrome") && !userAgent.includes("Edg")) {
    const match = userAgent.match(/Chrome\/(\d+\.\d+)/);
    return { name: "Chrome", version: match ? match[1] : "Unknown" };
  }

  // Firefox
  if (userAgent.includes("Firefox")) {
    const match = userAgent.match(/Firefox\/(\d+\.\d+)/);
    return { name: "Firefox", version: match ? match[1] : "Unknown" };
  }

  // Safari
  if (userAgent.includes("Safari") && !userAgent.includes("Chrome")) {
    const match = userAgent.match(/Version\/(\d+\.\d+)/);
    return { name: "Safari", version: match ? match[1] : "Unknown" };
  }

  // Edge
  if (userAgent.includes("Edg")) {
    const match = userAgent.match(/Edg\/(\d+\.\d+)/);
    return { name: "Edge", version: match ? match[1] : "Unknown" };
  }

  // Opera
  if (userAgent.includes("Opera") || userAgent.includes("OPR")) {
    const match = userAgent.match(/(?:Opera|OPR)\/(\d+\.\d+)/);
    return { name: "Opera", version: match ? match[1] : "Unknown" };
  }

  return { name: "Unknown", version: "Unknown" };
}

/**
 * Detects the operating system from user agent
 */
function getOSInfo(): { name: string; version: string } {
  const userAgent = navigator.userAgent;

  // Windows
  if (userAgent.includes("Windows")) {
    if (userAgent.includes("Windows NT 10.0"))
      return { name: "Windows", version: "10" };
    if (userAgent.includes("Windows NT 6.3"))
      return { name: "Windows", version: "8.1" };
    if (userAgent.includes("Windows NT 6.2"))
      return { name: "Windows", version: "8" };
    if (userAgent.includes("Windows NT 6.1"))
      return { name: "Windows", version: "7" };
    return { name: "Windows", version: "Unknown" };
  }

  // macOS
  if (userAgent.includes("Mac OS X")) {
    const match = userAgent.match(/Mac OS X (\d+[._]\d+)/);
    if (match) {
      const version = match[1].replace("_", ".");
      return { name: "macOS", version };
    }
    return { name: "macOS", version: "Unknown" };
  }

  // Linux
  if (userAgent.includes("Linux")) {
    return { name: "Linux", version: "Unknown" };
  }

  // Android
  if (userAgent.includes("Android")) {
    const match = userAgent.match(/Android (\d+\.\d+)/);
    return { name: "Android", version: match ? match[1] : "Unknown" };
  }

  // iOS
  if (userAgent.includes("iPhone") || userAgent.includes("iPad")) {
    const match = userAgent.match(/OS (\d+[._]\d+)/);
    if (match) {
      const version = match[1].replace("_", ".");
      return { name: "iOS", version };
    }
    return { name: "iOS", version: "Unknown" };
  }

  return { name: "Unknown", version: "Unknown" };
}

/**
 * Detects the device type based on screen size and user agent
 */
function getDeviceType(): string {
  const userAgent = navigator.userAgent;
  const screenWidth = window.screen.width;
  const screenHeight = window.screen.height;

  // Mobile detection
  if (
    userAgent.includes("Mobile") ||
    userAgent.includes("Android") ||
    userAgent.includes("iPhone")
  ) {
    return "Mobile";
  }

  // Tablet detection
  if (
    userAgent.includes("iPad") ||
    (screenWidth >= 768 && screenWidth <= 1024)
  ) {
    return "Tablet";
  }

  // Desktop detection
  if (screenWidth > 1024) {
    return "Desktop";
  }

  return "Unknown";
}

/**
 * Gets the current screen resolution
 */
function getScreenResolution(): string {
  return `${window.screen.width}x${window.screen.height}`;
}

/**
 * Gets the current timezone
 */
function getTimezone(): string {
  try {
    return Intl.DateTimeFormat().resolvedOptions().timeZone;
  } catch (error) {
    return "Unknown";
  }
}

/**
 * Gets the browser language
 */
function getLanguage(): string {
  return navigator.language || navigator.languages?.[0] || "Unknown";
}

/**
 * Gets the platform information
 */
function getPlatform(): string {
  return navigator.platform || "Unknown";
}

/**
 * Captures comprehensive browser information
 * This function should be called on the client side during login
 */
export function captureBrowserInfo(): BrowserInfo {
  const browser = getBrowserInfo();
  const os = getOSInfo();
  const deviceType = getDeviceType();

  return {
    browserName: browser.name,
    browserVersion: browser.version,
    osName: os.name,
    osVersion: os.version,
    deviceType,
    userAgent: navigator.userAgent,
    screenResolution: getScreenResolution(),
    timezone: getTimezone(),
    language: getLanguage(),
    platform: getPlatform(),
  };
}

/**
 * Validates if browser info can be captured (client-side only)
 */
export function canCaptureBrowserInfo(): boolean {
  return typeof window !== "undefined" && typeof navigator !== "undefined";
}
