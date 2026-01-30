/**
 * All CSS properties organized by category
 */
export const CSS_PROPERTIES = {
  // Box Model
  boxModel: [
    "width",
    "height",
    "min-width",
    "min-height",
    "max-width",
    "max-height",
    "margin",
    "margin-top",
    "margin-right",
    "margin-bottom",
    "margin-left",
    "padding",
    "padding-top",
    "padding-right",
    "padding-bottom",
    "padding-left",
    "border",
    "border-width",
    "border-style",
    "border-color",
    "border-radius",
    "box-sizing",
  ],

  // Flexbox
  flexbox: [
    "display",
    "flex-direction",
    "flex-wrap",
    "flex-flow",
    "justify-content",
    "align-items",
    "align-content",
    "order",
    "flex-grow",
    "flex-shrink",
    "flex-basis",
    "flex",
    "align-self",
    "gap",
    "row-gap",
    "column-gap",
  ],

  // Grid
  grid: [
    "display",
    "grid-template-columns",
    "grid-template-rows",
    "grid-template-areas",
    "grid-template",
    "grid-column-gap",
    "grid-row-gap",
    "grid-gap",
    "gap",
    "justify-items",
    "align-items",
    "place-items",
    "justify-content",
    "align-content",
    "place-content",
    "grid-auto-columns",
    "grid-auto-rows",
    "grid-auto-flow",
    "grid-column-start",
    "grid-column-end",
    "grid-row-start",
    "grid-row-end",
    "grid-column",
    "grid-row",
    "grid-area",
    "justify-self",
    "align-self",
    "place-self",
  ],

  // Position
  position: [
    "position",
    "top",
    "right",
    "bottom",
    "left",
    "z-index",
    "float",
    "clear",
  ],

  // Transform
  transform: [
    "transform",
    "transform-origin",
    "transform-style",
    "perspective",
    "perspective-origin",
    "backface-visibility",
  ],

  // Transition & Animation
  animation: [
    "transition",
    "transition-property",
    "transition-duration",
    "transition-timing-function",
    "transition-delay",
    "animation",
    "animation-name",
    "animation-duration",
    "animation-timing-function",
    "animation-delay",
    "animation-iteration-count",
    "animation-direction",
    "animation-fill-mode",
    "animation-play-state",
  ],

  // Visual
  visual: [
    "background",
    "background-color",
    "background-image",
    "background-position",
    "background-size",
    "background-repeat",
    "color",
    "opacity",
    "visibility",
    "overflow",
    "overflow-x",
    "overflow-y",
    "box-shadow",
    "filter",
    "backdrop-filter",
    "mix-blend-mode",
  ],

  // Typography
  typography: [
    "font-family",
    "font-size",
    "font-weight",
    "font-style",
    "line-height",
    "letter-spacing",
    "text-align",
    "text-decoration",
    "text-transform",
    "white-space",
    "word-spacing",
    "text-shadow",
  ],
};

/**
 * Properties allowed per chapter
 */
export const CHAPTER_PROPERTIES: Record<string, string[]> = {
  "chapter-1-basics": [
    "width",
    "height",
    "margin",
    "margin-top",
    "margin-right",
    "margin-bottom",
    "margin-left",
    "padding",
    "padding-top",
    "padding-right",
    "padding-bottom",
    "padding-left",
    "border",
    "border-width",
    "border-style",
    "border-color",
    "border-radius",
    "box-sizing",
    "background-color",
  ],

  "chapter-2-flexbox": [
    ...CSS_PROPERTIES.boxModel.slice(0, 6), // width, height, margins
    ...CSS_PROPERTIES.flexbox,
  ],

  "chapter-3-grid": [
    ...CSS_PROPERTIES.boxModel.slice(0, 6),
    ...CSS_PROPERTIES.grid,
  ],

  "chapter-4-position": [
    ...CSS_PROPERTIES.boxModel.slice(0, 6),
    ...CSS_PROPERTIES.position,
    ...CSS_PROPERTIES.transform,
  ],

  "chapter-5-animation": [
    ...CSS_PROPERTIES.boxModel.slice(0, 6),
    ...CSS_PROPERTIES.transform,
    ...CSS_PROPERTIES.animation,
  ],
};

/**
 * Get property description/hint
 */
export const PROPERTY_HINTS: Record<string, string> = {
  // Box Model
  width: "กำหนดความกว้างของ element ตัวอย่าง: width: 100px;",
  height: "กำหนดความสูงของ element ตัวอย่าง: height: 100px;",
  margin: "กำหนดระยะห่างภายนอก ตัวอย่าง: margin: 10px;",
  padding: "กำหนดระยะห่างภายใน ตัวอย่าง: padding: 10px;",
  border: "กำหนดเส้นขอบ ตัวอย่าง: border: 2px solid black;",
  "border-radius": "ปรับมุมให้โค้งมน ตัวอย่าง: border-radius: 8px;",
  "box-sizing": "กำหนดวิธีการคำนวณขนาดกล่อง ตัวอย่าง: box-sizing: border-box;",

  // Flexbox
  display: "กำหนดประเภทการแสดงผล ตัวอย่าง: display: flex;",
  "flex-direction": "กำหนดทิศทางของ flex ตัวอย่าง: flex-direction: column;",
  "justify-content":
    "จัดตำแหน่งในแนวนอน (แกนหลัก) ตัวอย่าง: justify-content: center;",
  "align-items": "จัดตำแหน่งในแนวตั้ง (แกนรอง) ตัวอย่าง: align-items: center;",
  "flex-wrap": "กำหนดการขึ้นบรรทัดใหม่ ตัวอย่าง: flex-wrap: wrap;",
  gap: "กำหนดระยะห่างระหว่าง item ตัวอย่าง: gap: 10px;",
  "flex-grow": "กำหนดอัตราการขยายตัว ตัวอย่าง: flex-grow: 1;",

  // Grid
  "grid-template-columns":
    "กำหนดคอลัมน์ใน Grid ตัวอย่าง: grid-template-columns: 1fr 1fr;",
  "grid-template-rows":
    "กำหนดแถวใน Grid ตัวอย่าง: grid-template-rows: 100px 100px;",
  "grid-column": "กำหนดตำแหน่ง item ตามคอลัมน์ ตัวอย่าง: grid-column: 1 / 3;",
  "grid-row": "กำหนดตำแหน่ง item ตามแถว ตัวอย่าง: grid-row: 1 / 2;",
  "grid-gap": "กำหนดระยะห่างใน Grid ตัวอย่าง: grid-gap: 10px;",

  // Position
  position: "กำหนดประเภทตำแหน่ง ตัวอย่าง: position: absolute;",
  top: "ระยะห่างจากด้านบน ตัวอย่าง: top: 10px;",
  left: "ระยะห่างจากด้านซ้าย ตัวอย่าง: left: 20px;",
  right: "ระยะห่างจากด้านขวา ตัวอย่าง: right: 0;",
  bottom: "ระยะห่างจากด้านล่าง ตัวอย่าง: bottom: 0;",
  "z-index": "ลำดับการซ้อนทับ (เลเยอร์) ตัวอย่าง: z-index: 10;",

  // Transform
  transform:
    "ปรับเปลี่ยนรูปร่าง/ตำแหน่ง ตัวอย่าง: transform: translateX(50px);",

  // Animation
  transition: "กำหนดเอฟเฟกต์การเปลี่ยนค่า ตัวอย่าง: transition: all 0.3s ease;",
  animation: "กำหนดอนิเมชั่น ตัวอย่าง: animation: bounce 1s infinite;",
};

/**
 * Get all properties for a chapter
 */
export function getChapterProperties(chapterId: string): string[] {
  return CHAPTER_PROPERTIES[chapterId] || [];
}

/**
 * Get hint for a property
 */
export function getPropertyHint(property: string): string {
  return PROPERTY_HINTS[property] || `กำหนดค่าคุณสมบัติ ${property}`;
}

/**
 * Check if a property is valid CSS
 */
export function isValidProperty(property: string): boolean {
  const allProperties = Object.values(CSS_PROPERTIES).flat();
  return allProperties.includes(property);
}
