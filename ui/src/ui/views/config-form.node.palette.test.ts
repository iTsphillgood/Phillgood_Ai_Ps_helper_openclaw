import { describe, it, expect, vi } from 'vitest';
import { renderNode } from './config-form.node';

// Helper to inspect lit-html TemplateResult
function hasString(result: any, str: string): boolean {
  if (!result || !result.strings) return false;
  // result.strings is an array of static parts of the template.
  // We need to check if any of these strings contains the expected string.
  return result.strings.some((s: string) => s.includes(str));
}

// Recursive helper to find strings in nested templates
function findStringInTemplate(result: any, str: string): boolean {
  if (!result) return false;

  if (hasString(result, str)) return true;

  if (result.values) {
    for (const val of result.values) {
      if (typeof val === 'object' && val !== null && 'strings' in val) {
         if (findStringInTemplate(val, str)) return true;
      }
      if (Array.isArray(val)) {
        for (const item of val) {
           if (typeof item === 'object' && item !== null && 'strings' in item) {
             if (findStringInTemplate(item, str)) return true;
           }
        }
      }
    }
  }
  return false;
}

describe('renderNode accessibility', () => {
  const commonParams = {
    hints: {},
    unsupported: new Set<string>(),
    disabled: false,
    onPatch: vi.fn(),
  };

  it('renderTextInput should not have aria-label on reset button initially (will fail)', () => {
    const params = {
      ...commonParams,
      schema: { type: 'string', default: 'default' } as any,
      value: 'current',
      path: ['test'],
      inputType: 'text' as const,
    };

    // We expect this to FAIL initially because aria-label is missing
    const result = renderNode(params);
    const hasLabel = findStringInTemplate(result, 'aria-label="Reset to default"');

    // In TDD, we assert false initially to confirm it's missing,
    // but the plan says "Run the test to confirm it fails".
    // So I should write the expectation that I WANT (true), and see it fail.
    expect(hasLabel).toBe(true);
  });

  it('renderNumberInput should have aria-labels on buttons', () => {
    const params = {
      ...commonParams,
      schema: { type: 'number', default: 10 } as any,
      value: 10,
      path: ['test'],
    };

    const result = renderNode(params);
    const hasDecrease = findStringInTemplate(result, 'aria-label="Decrease value"');
    const hasIncrease = findStringInTemplate(result, 'aria-label="Increase value"');

    expect(hasDecrease).toBe(true);
    expect(hasIncrease).toBe(true);
  });

  it('renderArray should have aria-label on remove button', () => {
     const params = {
      ...commonParams,
      schema: { type: 'array', items: { type: 'string' }, default: ['a'] } as any,
      value: ['a'],
      path: ['test'],
    };

    const result = renderNode(params);
    const hasRemove = findStringInTemplate(result, 'aria-label="Remove item"');

    expect(hasRemove).toBe(true);
  });

  it('renderMapField should have aria-label on remove button', () => {
     // Trigger renderMapField via object with additionalProperties
     const params = {
      ...commonParams,
      schema: { type: 'object', additionalProperties: { type: 'string' } } as any,
      value: { custom: 'val' },
      path: ['test'],
    };

    const result = renderNode(params);
    const hasRemove = findStringInTemplate(result, 'aria-label="Remove entry"');

    expect(hasRemove).toBe(true);
  });
});
