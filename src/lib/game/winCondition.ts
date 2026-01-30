import type { WinCondition, WinResult, WinConditionResult } from "@/types";
import { compareValues } from "@/lib/css/parser";

/**
 * Check a single win condition against an element
 */
export function checkWinCondition(
  condition: WinCondition,
  container: HTMLElement,
): WinConditionResult {
  const element = container.querySelector(condition.selector) as HTMLElement;

  if (!element) {
    return {
      condition,
      passed: false,
      actual: "Element not found",
      expected: condition.selector,
    };
  }

  switch (condition.type) {
    case "style-match":
      return checkStyleMatch(condition, element);
    case "position-match":
      return checkPositionMatch(condition, element);
    case "layout-match":
      return checkLayoutMatch(condition, container, element);
    case "visibility":
      return checkVisibility(condition, element);
    case "animation":
      return checkAnimation(condition, element);
    default:
      return {
        condition,
        passed: false,
        actual: "Unknown condition type",
      };
  }
}

/**
 * Check all win conditions
 */
export function checkAllConditions(
  conditions: WinCondition[],
  container: HTMLElement,
): WinResult {
  const results: WinConditionResult[] = [];
  let passedCount = 0;

  for (const condition of conditions) {
    const result = checkWinCondition(condition, container);
    results.push(result);
    if (result.passed) {
      passedCount++;
    }
  }

  return {
    isWin: passedCount === conditions.length,
    passedConditions: passedCount,
    totalConditions: conditions.length,
    details: results,
  };
}

/**
 * Check style-match condition
 */
function checkStyleMatch(
  condition: WinCondition,
  element: HTMLElement,
): WinConditionResult {
  const computed = window.getComputedStyle(element);

  for (const [property, expectedValue] of Object.entries(condition.expected)) {
    const actualValue = computed.getPropertyValue(property);
    const expectedStr = String(expectedValue);

    if (!compareValues(actualValue, expectedStr)) {
      return {
        condition,
        passed: false,
        actual: actualValue,
        expected: expectedStr,
      };
    }
  }

  return {
    condition,
    passed: true,
  };
}

/**
 * Check position-match condition
 */
function checkPositionMatch(
  condition: WinCondition,
  element: HTMLElement,
): WinConditionResult {
  const rect = element.getBoundingClientRect();
  const tolerance = condition.tolerance || 5;

  const expectedX = Number(condition.expected.x);
  const expectedY = Number(condition.expected.y);

  const xMatch = Math.abs(rect.left - expectedX) <= tolerance;
  const yMatch = Math.abs(rect.top - expectedY) <= tolerance;

  if (xMatch && yMatch) {
    return {
      condition,
      passed: true,
    };
  }

  return {
    condition,
    passed: false,
    actual: `(${Math.round(rect.left)}, ${Math.round(rect.top)})`,
    expected: `(${expectedX}, ${expectedY})`,
  };
}

/**
 * Check layout-match condition (children arrangement)
 */
function checkLayoutMatch(
  condition: WinCondition,
  container: HTMLElement,
  parent: HTMLElement,
): WinConditionResult {
  const children = Array.from(parent.children) as HTMLElement[];
  const tolerance = condition.tolerance || 5;

  // Check arrangement type
  const arrangement = condition.expected.arrangement as string;

  if (arrangement === "horizontal") {
    // Check if children are arranged horizontally
    let prevRight = -Infinity;
    for (const child of children) {
      const rect = child.getBoundingClientRect();
      if (rect.left < prevRight - tolerance) {
        return {
          condition,
          passed: false,
          actual: "not horizontal",
          expected: "horizontal",
        };
      }
      prevRight = rect.right;
    }
    return { condition, passed: true };
  }

  if (arrangement === "vertical") {
    // Check if children are arranged vertically
    let prevBottom = -Infinity;
    for (const child of children) {
      const rect = child.getBoundingClientRect();
      if (rect.top < prevBottom - tolerance) {
        return {
          condition,
          passed: false,
          actual: "not vertical",
          expected: "vertical",
        };
      }
      prevBottom = rect.bottom;
    }
    return { condition, passed: true };
  }

  if (arrangement === "centered") {
    // Check if children are centered
    const parentRect = parent.getBoundingClientRect();
    const parentCenterX = parentRect.left + parentRect.width / 2;

    for (const child of children) {
      const childRect = child.getBoundingClientRect();
      const childCenterX = childRect.left + childRect.width / 2;
      if (Math.abs(childCenterX - parentCenterX) > tolerance) {
        return {
          condition,
          passed: false,
          actual: "not centered",
          expected: "centered",
        };
      }
    }
    return { condition, passed: true };
  }

  return {
    condition,
    passed: false,
    actual: "unknown arrangement",
    expected: arrangement,
  };
}

/**
 * Check visibility condition
 */
function checkVisibility(
  condition: WinCondition,
  element: HTMLElement,
): WinConditionResult {
  const computed = window.getComputedStyle(element);
  const isVisible =
    computed.display !== "none" &&
    computed.visibility !== "hidden" &&
    computed.opacity !== "0";

  const expectedVisible = condition.expected.visible === true;

  return {
    condition,
    passed: isVisible === expectedVisible,
    actual: isVisible ? "visible" : "hidden",
    expected: expectedVisible ? "visible" : "hidden",
  };
}

/**
 * Check animation condition
 */
function checkAnimation(
  condition: WinCondition,
  element: HTMLElement,
): WinConditionResult {
  const computed = window.getComputedStyle(element);
  const animationName = computed.animationName;
  const animationPlayState = computed.animationPlayState;

  const expectedRunning = condition.expected.running === true;
  const isRunning =
    animationName !== "none" && animationPlayState === "running";

  return {
    condition,
    passed: isRunning === expectedRunning,
    actual: isRunning ? "running" : "stopped",
    expected: expectedRunning ? "running" : "stopped",
  };
}

/**
 * Get a human-readable description of a win condition
 */
export function describeCondition(condition: WinCondition): string {
  switch (condition.type) {
    case "style-match":
      const props = Object.entries(condition.expected)
        .map(([k, v]) => `${k}: ${v}`)
        .join(", ");
      return `Set ${props}`;
    case "position-match":
      return `Move element to (${condition.expected.x}, ${condition.expected.y})`;
    case "layout-match":
      return `Arrange items ${condition.expected.arrangement}`;
    case "visibility":
      return condition.expected.visible
        ? "Show the element"
        : "Hide the element";
    case "animation":
      return condition.expected.running
        ? "Start the animation"
        : "Stop the animation";
    default:
      return "Complete the objective";
  }
}
