import type { Level } from "@/types";

const level: Level = {
  id: "1-5",
  chapter: "chapter-1-basics",
  order: 5,
  title: "เจ้าของกล่อง",
  description:
    "รวมทุกอย่าง! ทำกล่องขนาด 150x100px, เพิ่ม padding 15px, margin 20px และ border dashed 2px",
  difficulty: "medium",
  estimatedTime: 90,

  allowedProperties: [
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
  ],

  scene: {
    html: `
      <div class="scene">
        <div class="container">
          <div class="target">🏆</div>
        </div>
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
      .container {
        background: rgba(255,255,255,0.05);
        padding: 40px;
        border-radius: 16px;
        border: 1px solid rgba(255,255,255,0.1);
      }
      .target {
        background: linear-gradient(135deg, #f5af19 0%, #f12711 100%);
        border-radius: 12px;
        display: flex;
        justify-content: center;
        align-items: center;
        font-size: 36px;
        box-shadow: 0 10px 40px rgba(245, 175, 25, 0.4);
        transition: all 0.3s ease;
        color: white;
      }
    `,
    editableSelector: ".target",
  },

  winConditions: [
    {
      type: "style-match",
      selector: ".target",
      expected: {
        width: "150px",
        height: "100px",
      },
    },
    {
      type: "style-match",
      selector: ".target",
      expected: {
        padding: "15px",
      },
    },
    {
      type: "style-match",
      selector: ".target",
      expected: {
        margin: "20px",
      },
    },
    {
      type: "style-match",
      selector: ".target",
      expected: {
        "border-style": "dashed",
        "border-width": "2px",
      },
    },
  ],

  hints: [
    {
      id: "hint-1",
      text: "เริ่มจาก width และ height เพื่อกำหนดขนาด",
      cost: 10,
    },
    {
      id: "hint-2",
      text: "เพิ่ม padding สำหรับระยะห่างภายใน, margin สำหรับภายนอก",
      cost: 15,
    },
    {
      id: "hint-3",
      text: "ใช้ 'dashed' เป็นสไตล์ของ border",
      cost: 15,
    },
    {
      id: "hint-4",
      text: "เฉลยเต็ม: width: 150px; height: 100px; padding: 15px; margin: 20px; border: 2px dashed white;",
      cost: 30,
    },
  ],

  solution: `.target {
  width: 150px;
  height: 100px;
  padding: 15px;
  margin: 20px;
  border: 2px dashed white;
}`,

  starConditions: [
    { star: 1, type: "attempts", threshold: 15 },
    { star: 2, type: "time", threshold: 120 },
    { star: 3, type: "no-hints", threshold: 0 },
  ],
};

export default level;
