import { describe, expect, it } from 'vitest';
import { injectControlUiConfig } from './control-ui.js';

describe('injectControlUiConfig', () => {
  it('should prevent XSS by escaping HTML tags in JSON strings', () => {
    const maliciousInput = '</script><script>alert("XSS")</script>';
    const html = '<html><head></head><body></body></html>';

    const result = injectControlUiConfig(html, {
      basePath: '/',
      assistantName: maliciousInput,
      assistantAvatar: maliciousInput
    });

    // The result should contain the injection point
    expect(result).toContain('window.__OPENCLAW_ASSISTANT_NAME__=');

    // The result should NOT contain the raw closing script tag inside the string
    // Because that would close the script block early.
    // We check for the sequence that would break the script tag
    expect(result).not.toContain('</script><script>');

    // It should instead contain unicode escapes for the angle brackets
    expect(result).toContain('\\u003c/script\\u003e');
  });
});
