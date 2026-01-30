import type { Level } from "@/types";

const level: Level = {
  id: "1-2",
  chapter: "chapter-1-basics",
  order: 2,
  title: "ดันออกไป",
  description: "ใช้ margin เพื่อดันกล่องห่างจากขอบซ้าย 50px",
  difficulty: "easy",
  estimatedTime: 45,

  allowedProperties: [
    "margin",
    "margin-left",
    "margin-right",
    "margin-top",
    "margin-bottom",
  ],
  propertyHints: {
    margin: "กำหนดระยะห่างภายนอก element ตัวอย่าง: margin: 10px;",
    "margin-left": "กำหนดระยะห่างทางซ้าย ตัวอย่าง: margin-left: 50px;",
  },

  scene: {
    html: `
      <div class="scene">
        <div class="container">
          <div class="target">📦</div>
        </div>
      </div>
    `,
    baseCSS: `
      .scene {
        width: 100%;
        height: 100%;
        display: flex;
        align-items: center;
        background: linear-gradient(135deg, #0f0c29 0%, #302b63 50%, #24243e 100%);
      }
      .container {
        width: 100%;
        height: 120px;
        background: rgba(255,255,255,0.05);
        border: 2px dashed rgba(255,255,255,0.2);
        border-radius: 8px;
      }
      .target {
        width: 80px;
        height: 80px;
        background: linear-gradient(135deg, #f093fb 0%, #f5576c 100%);
        border-radius: 12px;
        display: flex;
        justify-content: center;
        align-items: center;
        font-size: 32px;
        box-shadow: 0 10px 40px rgba(240, 147, 251, 0.3);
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
        "margin-left": "50px",
      },
    },
  ],

  hints: [
    {
      id: "hint-1",
      text: "Margin สร้างระยะห่างบริเวณภายนอก element",
      cost: 10,
    },
    {
      id: "hint-2",
      text: "ใช้ 'margin-left' เพื่อดันออกจากด้านซ้าย",
      cost: 15,
    },
    {
      id: "hint-3",
      text: "เฉลย: margin-left: 50px;",
      cost: 25,
      revealProperty: "margin-left",
    },
  ],

  solution: `.target {
  margin-left: 50px;
}`,

  starConditions: [
    { star: 1, type: "attempts", threshold: 10 },
    { star: 2, type: "time", threshold: 60 },
    { star: 3, type: "no-hints", threshold: 0 },
  ],
};

export default level;
