import type { Level } from "@/types";

const level: Level = {
  id: "1-3",
  chapter: "chapter-1-basics",
  order: 3,
  title: "พื้นที่ภายใน",
  description: "เพิ่ม padding 20px ภายในกล่องเพื่อให้ข้อความมีพื้นที่หายใจ",
  difficulty: "easy",
  estimatedTime: 45,

  allowedProperties: [
    "padding",
    "padding-top",
    "padding-right",
    "padding-bottom",
    "padding-left",
  ],
  propertyHints: {
    padding: "กำหนดระยะห่างภายใน element ตัวอย่าง: padding: 20px;",
  },

  scene: {
    html: `
      <div class="scene">
        <div class="target">Hello CSS!</div>
      </div>
    `,
    baseCSS: `
      .scene {
        width: 100%;
        height: 100%;
        display: flex;
        justify-content: center;
        align-items: center;
        background: linear-gradient(135deg, #134e5e 0%, #71b280 100%);
      }
      .target {
        background: rgba(255,255,255,0.95);
        color: #1a1a2e;
        border-radius: 12px;
        font-size: 18px;
        font-weight: 600;
        box-shadow: 0 10px 40px rgba(0,0,0,0.2);
        transition: all 0.3s ease;
      }
    `,
    editableSelector: ".target",
  },

  winConditions: [
    {
      type: "style-match",
      selector: ".target",
      expected: {
        padding: "20px",
      },
    },
  ],

  hints: [
    {
      id: "hint-1",
      text: "Padding สร้างระยะห่างภายใน element ระหว่างเนื้อหากับขอบ",
      cost: 10,
    },
    {
      id: "hint-2",
      text: "ใช้ 'padding' เพื่อเพิ่มระยะห่างเท่ากันทุกด้าน",
      cost: 15,
    },
    {
      id: "hint-3",
      text: "เฉลย: padding: 20px;",
      cost: 25,
      revealProperty: "padding",
    },
  ],

  solution: `.target {
  padding: 20px;
}`,

  starConditions: [
    { star: 1, type: "attempts", threshold: 10 },
    { star: 2, type: "time", threshold: 60 },
    { star: 3, type: "no-hints", threshold: 0 },
  ],
};

export default level;
