const loadAndRunCookieScript = (e: any) => {
  if (e) e.preventDefault();
  try {
    if (
      (window as any).OneTrust &&
      typeof (window as any).OneTrust.ToggleInfoDisplay === 'function'
    ) {
      (window as any).OneTrust.ToggleInfoDisplay();
    } else if (
      (window as any).Optanon &&
      typeof (window as any).Optanon.TriggerConsentUI === 'function'
    ) {
      (window as any).Optanon.TriggerConsentUI();
    } else {
      console.warn('Cookie preference center is not ready yet.');
    }
  } catch (err) {
    console.error('Failed to open cookie preference center:', err);
  }
};

export default loadAndRunCookieScript;
