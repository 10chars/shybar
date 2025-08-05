const observer = new MutationObserver(() => {
  const btn = document.querySelector('[data-testid="close-sidebar-button"]');
  if (btn) {
    btn.click();
    observer.disconnect();
  }
});

observer.observe(document.body, {
  childList: true,
  subtree: true,
});
