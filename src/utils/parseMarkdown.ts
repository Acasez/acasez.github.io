export function parseMarkdownByHeaders(
  markdown: string,
): Record<string, string> {
  // A Map avoids clashes with names such as "constructor" or "__proto__"
  const sections = new Map<string, string[]>();
  let currentContent: string[] | undefined;
  let openFence: string | undefined;

  for (const line of markdown.split(/\r?\n/)) {
    const trimmedLine = line.trim();

    if (openFence) {
      // Closing fence: same character, at least as long, nothing after it
      const close = trimmedLine.match(/^(`{3,}|~{3,})$/);
      if (close && close[1].startsWith(openFence)) openFence = undefined;
    } else {
      const headerMatch = trimmedLine.match(/^#{1,3}\s+(.+)$/);
      if (headerMatch) {
        const title = headerMatch[1];
        // Repeated titles share one section
        currentContent = sections.get(title) ?? [];
        if (currentContent.length) currentContent.push("");
        sections.set(title, currentContent);
        continue;
      }
      openFence = trimmedLine.match(/^(`{3,}(?=[^`]*$)|~{3,})/)?.[1];
    }

    currentContent?.push(line);
  }

  return Object.fromEntries(
    [...sections].map(([title, lines]) => [title, lines.join("\n").trim()]),
  );
}
