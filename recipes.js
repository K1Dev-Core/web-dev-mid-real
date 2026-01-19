const recipes = [
  {
    id: 1,
    name: "Espresso Shot",
    description: "เข้มข้น ดุดัน ไม่เกรงใจใคร",
    requirements: {
      minVol: 40,
      maxVol: 60,
      targetColor: { r: 60, g: 30, b: 10 },
    },
    ingredientsHint: ["Coffee x2"],
  },
  {
    id: 2,
    name: "Americano",
    description: "กาแฟดำเจือจางด้วยน้ำร้อน",
    requirements: {
      minVol: 140,
      maxVol: 180,
      targetColor: { r: 90, g: 60, b: 50 },
    },
    ingredientsHint: ["Coffee x2", "Water x5"],
  },
  {
    id: 3,
    name: "Classic Latte",
    description: "นมนุ่มละมุน ผสมกาแฟ",
    requirements: {
      minVol: 180,
      maxVol: 220,
      targetColor: { r: 180, g: 160, b: 140 },
    },
    ingredientsHint: ["Coffee x2", "Milk x7"],
  },
  {
    id: 4,
    name: "Mocha",
    description: "กาแฟผสมโกโก้เข้มข้น",
    requirements: {
      minVol: 160,
      maxVol: 200,
      targetColor: { r: 100, g: 70, b: 50 },
    },
    ingredientsHint: ["Coffee x2", "Milk x3", "Chocolate x3"],
  },
  {
    id: 5,
    name: "Dark Chocolate Milk",
    description: "นมช็อกโกแลตเย็น (ไม่มีกาแฟ)",
    requirements: {
      minVol: 180,
      maxVol: 220,
      targetColor: { r: 140, g: 100, b: 80 },
    },
    ingredientsHint: ["Milk x5", "Chocolate x4"],
  },
  {
    id: 6,
    name: "Flat White",
    description: "กาแฟนมที่เข้มกว่าลาเต้",
    requirements: {
      minVol: 120,
      maxVol: 160,
      targetColor: { r: 150, g: 130, b: 110 },
    },
    ingredientsHint: ["Coffee x3", "Milk x3"],
  },
  {
    id: 7,
    name: "Long Black",
    description: "น้ำร้อนราดทับด้วยกาแฟ",
    requirements: {
      minVol: 100,
      maxVol: 140,
      targetColor: { r: 110, g: 110, b: 110 },
    },
    ingredientsHint: ["Water x3", "Coffee x2"],
  },
  {
    id: 8,
    name: "Piccolo Latte",
    description: "ลาเต้แก้วจิ๋ว",
    requirements: {
      minVol: 80,
      maxVol: 100,
      targetColor: { r: 170, g: 150, b: 130 },
    },
    ingredientsHint: ["Coffee x1", "Milk x3"],
  },
  {
    id: 9,
    name: "Chocopresso",
    description: "เอสเพรสโซ่ผสมช็อกโกแลตเพียวๆ",
    requirements: {
      minVol: 60,
      maxVol: 80,
      targetColor: { r: 70, g: 40, b: 30 },
    },
    ingredientsHint: ["Coffee x2", "Chocolate x1"],
  },
  {
    id: 10,
    name: "Milk & Water (Health?)",
    description: "เมนูลับ: นมผสมน้ำเปล่า",
    requirements: {
      minVol: 150,
      maxVol: 190,
      targetColor: { r: 240, g: 240, b: 250 },
    },
    ingredientsHint: ["Milk x4", "Water x4"],
  },
];
