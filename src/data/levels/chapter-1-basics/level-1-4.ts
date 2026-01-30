import type { Level } from "@/types";

const level: Level = {
  id: "1-4",
  chapter: "chapter-1-basics",
  order: 4,
  title: "ใส่กรอบ",
  description: "เพิ่ม border สีขาวแบบ solid หนา 3px",
  difficulty: "easy",
  estimatedTime: 45,

  allowedProperties: [
    "border",
    "border-width",
    "border-style",
    "border-color",
    "border-radius",
  ],
  propertyHints: {
    border:
      "Shorthand สำหรับ border-width, border-style และ border-color ตัวอย่าง: border: 2px solid red;",
  },

  scene: {
    html: `
      <div class="scene">
        <div class="target">🖼️</div>
      </div>
    `,
    baseCSS: `
      .scene {
        width: 100%;
        height: 100%;
        display: flex;
        justify-content: center;
        align-items: center;
        background: linear-gradient(135deg, #232526 0%, #414345 100%);
      }
      .target {
        width: 120px;
        height: 120px;
        background: linear-gradient(135deg, #11998e 0%, #38ef7d 100%);
        border-radius: 16px;
        display: flex;
        justify-content: center;
        align-items: center;
        font-size: 48px;
        box-shadow: 0 10px 40px rgba(17, 153, 142, 0.4);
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
        "border-width": "3px",
        "border-style": "solid",
        "border-color": "rgb(255, 255, 255)",
      },
    },
  ],

  hints: [
    {
      id: "hint-1",
      text: "Border มีสามส่วน: ความกว้าง, สไตล์, และสี",
      cost: 10,
    },
    {
      id: "hint-2",
      text: "ใช้รูปแบบย่อ: border: [ความกว้าง] [สไตล์] [สี];",
      cost: 15,
    },
    {
      id: "hint-3",
      text: "เฉลย: border: 3px solid white;",
      cost: 25,
      revealProperty: "border",
    },
  ],

  solution: `.target {
  border: 3px solid white;
}`,

  starConditions: [
    { star: 1, type: "attempts", threshold: 10 },
    { star: 2, type: "time", threshold: 60 },
    { star: 3, type: "no-hints", threshold: 0 },
  ],
};

export default level;
