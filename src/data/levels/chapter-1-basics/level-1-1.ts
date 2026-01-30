import type { Level } from "@/types";

const level: Level = {
  id: "1-1",
  chapter: "chapter-1-basics",
  order: 1,
  title: "ขนาดสำคัญ",
  description: "ทำให้กล่องกว้าง 100px และสูง 100px",
  difficulty: "easy",
  estimatedTime: 30,

  allowedProperties: ["width", "height"],
  propertyHints: {
    width: "กำหนดความกว้างของ element ตัวอย่าง: width: 100px;",
    height: "กำหนดความสูงของ element ตัวอย่าง: height: 100px;",
  },

  scene: {
    html: `
      <div class="scene">
        <div class="target">🎯</div>
      </div>
    `,
    baseCSS: `
      .scene {
        width: 100%;
        height: 100%;
        display: flex;
        justify-content: center;
        align-items: center;
        background: linear-gradient(135deg, #1a1a2e 0%, #16213e 100%);
      }
      .target {
        background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
        border-radius: 12px;
        display: flex;
        justify-content: center;
        align-items: center;
        font-size: 32px;
        box-shadow: 0 10px 40px rgba(102, 126, 234, 0.4);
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
        width: "100px",
        height: "100px",
      },
    },
  ],

  hints: [
    {
      id: "hint-1",
      text: "ใช้ 'width' เพื่อกำหนดขนาดแนวนอน",
      cost: 10,
    },
    {
      id: "hint-2",
      text: "ใช้ 'height' เพื่อกำหนดขนาดแนวตั้ง",
      cost: 10,
    },
    {
      id: "hint-3",
      text: "ลอง: width: 100px; height: 100px;",
      cost: 20,
      revealProperty: "width",
    },
  ],

  solution: `.target {
  width: 100px;
  height: 100px;
}`,

  starConditions: [
    { star: 1, type: "attempts", threshold: 10 },
    { star: 2, type: "time", threshold: 60 },
    { star: 3, type: "no-hints", threshold: 0 },
  ],
};

export default level;
