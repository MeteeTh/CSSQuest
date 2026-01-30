import type { ParsedCSS, ValidationResult, CSSError } from "@/types";

/**
 * Parse a CSS string into structured format
 * Expected format: .selector { property: value; }
 */
export function parseCSSString(css: string): ParsedCSS[] {
  const results: ParsedCSS[] = [];
  const ruleRegex = /([^{]+)\s*\{([^}]*)\}/g;
  let match;

  while ((match = ruleRegex.exec(css)) !== null) {
    const selector = match[1].trim();
    const propertiesStr = match[2].trim();
    const properties: Record<string, string> = {};

    // Parse individual properties
    const propertyPairs = propertiesStr.split(";").filter((p) => p.trim());

    for (const pair of propertyPairs) {
      const colonIndex = pair.indexOf(":");
      if (colonIndex > 0) {
        const property = pair.substring(0, colonIndex).trim();
        const value = pair.substring(colonIndex + 1).trim();
        if (property && value) {
          properties[property] = value;
        }
      }
    }

    results.push({
      selector,
      properties,
      raw: match[0],
    });
  }

  return results;
}

/**
 * Validate CSS syntax and check against allowed properties
 */
export function validateCSS(
  css: string,
  allowedProperties: string[] = [],
): ValidationResult {
  const errors: CSSError[] = [];
  const warnings: CSSError[] = [];

  // Check for basic syntax errors
  const openBraces = (css.match(/{/g) || []).length;
  const closeBraces = (css.match(/}/g) || []).length;

  if (openBraces !== closeBraces) {
    errors.push({
      line: 1,
      column: 1,
      message: `Mismatched braces: ${openBraces} opening, ${closeBraces} closing`,
      severity: "error",
    });
  }

  // Parse and check properties
  const parsed = parseCSSString(css);

  for (const rule of parsed) {
    for (const property of Object.keys(rule.properties)) {
      // Check if property is allowed
      if (
        allowedProperties.length > 0 &&
        !allowedProperties.includes(property)
      ) {
        const lineNumber = getLineNumber(css, property);
        errors.push({
          line: lineNumber,
          column: 1,
          message: `Property "${property}" is not allowed in this level`,
          severity: "error",
        });
      }

      // Check for empty values
      if (!rule.properties[property]) {
        const lineNumber = getLineNumber(css, property);
        warnings.push({
          line: lineNumber,
          column: 1,
          message: `Property "${property}" has no value`,
          severity: "warning",
        });
      }
    }
  }

  return {
    isValid: errors.length === 0,
    errors,
    warnings,
  };
}

/**
 * Get line number for a property in the CSS string
 */
function getLineNumber(css: string, searchTerm: string): number {
  const lines = css.split("\n");
  for (let i = 0; i < lines.length; i++) {
    if (lines[i].includes(searchTerm)) {
      return i + 1;
    }
  }
  return 1;
}

/**
 * Apply parsed CSS to an element
 */
export function applyCSSToElement(
  element: HTMLElement,
  parsed: ParsedCSS,
): void {
  for (const [property, value] of Object.entries(parsed.properties)) {
    // Convert kebab-case to camelCase for style property
    const camelProperty = property.replace(/-([a-z])/g, (_, letter) =>
      letter.toUpperCase(),
    );
    (element.style as Record<string, string>)[camelProperty] = value;
  }
}

/**
 * Extract computed styles from an element
 */
export function extractComputedStyles(
  element: HTMLElement,
  properties: string[],
): Record<string, string> {
  const computed = window.getComputedStyle(element);
  const result: Record<string, string> = {};

  for (const property of properties) {
    result[property] = computed.getPropertyValue(property);
  }

  return result;
}

/**
 * Normalize a CSS value for comparison
 * Handles units, colors, etc.
 */
export function normalizeValue(value: string): string {
  let normalized = value.trim().toLowerCase();

  // Remove extra spaces
  normalized = normalized.replace(/\s+/g, " ");

  // Normalize colors
  if (normalized.startsWith("rgb")) {
    // Keep as-is for now, could convert to hex
  }

  // Remove trailing semicolons
  normalized = normalized.replace(/;$/, "");

  return normalized;
}

/**
 * Compare two CSS values, accounting for equivalent representations
 */
export function compareValues(actual: string, expected: string): boolean {
  const normalizedActual = normalizeValue(actual);
  const normalizedExpected = normalizeValue(expected);

  // Direct match
  if (normalizedActual === normalizedExpected) {
    return true;
  }

  // Handle numeric comparisons with units
  const numericPattern = /^(-?\d+(?:\.\d+)?)(px|em|rem|%|vh|vw)?$/;
  const actualMatch = normalizedActual.match(numericPattern);
  const expectedMatch = normalizedExpected.match(numericPattern);

  if (actualMatch && expectedMatch) {
    const actualNum = parseFloat(actualMatch[1]);
    const expectedNum = parseFloat(expectedMatch[1]);
    const actualUnit = actualMatch[2] || "px";
    const expectedUnit = expectedMatch[2] || "px";

    // Same unit, compare numbers
    if (actualUnit === expectedUnit) {
      return Math.abs(actualNum - expectedNum) < 0.01;
    }
  }

  return false;
}

/**
 * Generate CSS string from parsed CSS
 */
export function generateCSSString(parsed: ParsedCSS[]): string {
  return parsed
    .map((rule) => {
      const properties = Object.entries(rule.properties)
        .map(([prop, value]) => `  ${prop}: ${value};`)
        .join("\n");
      return `${rule.selector} {\n${properties}\n}`;
    })
    .join("\n\n");
}
