export const extractTiptapText = (node: unknown): string => {
  if (!node || typeof node !== 'object') {
    return '';
  }

  const currentNode = node as {
    text?: unknown;
    content?: unknown;
  };

  const ownText = typeof currentNode.text === 'string' ? currentNode.text : '';

  const childrenText = Array.isArray(currentNode.content)
    ? currentNode.content.map(extractTiptapText).join(' ')
    : '';

  return [ownText, childrenText].filter(Boolean).join(' ');
};
