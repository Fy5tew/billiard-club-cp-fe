export const copyText = async (text: string) => {
  if (navigator.clipboard?.writeText) {
    try {
      await navigator.clipboard.writeText(text);
      return;
    } catch {
      // Some browsers only allow copying through a user-initiated copy event.
    }
  }

  let copied = false;
  const onCopy = (event: ClipboardEvent) => {
    if (!event.clipboardData) return;

    event.preventDefault();
    event.clipboardData.setData('text/plain', text);
    copied = true;
  };

  document.addEventListener('copy', onCopy, true);
  try {
    if (!document.execCommand('copy') || !copied) {
      throw new Error('Copy failed');
    }
  } finally {
    document.removeEventListener('copy', onCopy, true);
  }
};
