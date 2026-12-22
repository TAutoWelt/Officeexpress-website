import type { Category } from "@/types/content";

export const categories: Category[] = [
  {
    id: "materijali",
    slug: "kancelariski-materijali",
    name: "Канцелариски материјали",
    description: "Хартија, регистратори, пенкала и сè што секојдневно ѝ треба на една канцеларија.",
    accent: "#cfe2ff",
    sortOrder: 1,
    objects: [
      { name: "binder", x: 32, y: 0, width: 45, drift: [0, -14] },
      { name: "paper-stack", x: 2, y: 38, width: 38, drift: [-14, 4] },
      { name: "sticky", x: 58, y: 57, width: 39, drift: [14, 6] },
      { name: "clip-red", x: 81, y: 14, width: 14, rotate: 12, drift: [12, -12] },
    ],
  },
  {
    id: "uchilishen",
    slug: "uchilishen-pribor",
    name: "Училишен прибор",
    description: "Ранци, тетратки, боици и прибор за секој училиштен ден.",
    accent: "#ffe38a",
    sortOrder: 2,
    objects: [
      { name: "ruler", x: 58, y: 26, width: 42, drift: [16, -6] },
      { name: "backpack", x: 26, y: 0, width: 54, drift: [0, -12] },
      { name: "pencils", x: 0, y: 53, width: 50, drift: [-12, 8] },
      { name: "eraser", x: 56, y: 77, width: 38, drift: [12, 10] },
    ],
  },
  {
    id: "oprema",
    slug: "kancelariska-oprema",
    name: "Канцелариска опрема",
    description: "Калкулатори, хефталици и помагала за уредно работно место.",
    accent: "#ffd3b3",
    sortOrder: 3,
    objects: [
      { name: "scissors", x: 66, y: 48, width: 34, drift: [14, 8] },
      { name: "calculator", x: 24, y: 0, width: 66, drift: [8, -12] },
      { name: "stapler", x: 0, y: 58, width: 68, drift: [-12, 8] },
    ],
  },
  {
    id: "mebel",
    slug: "kancelariski-mebel",
    name: "Канцелариски мебел",
    description: "Работни маси, столици и решенија за опремување на цел простор.",
    accent: "#cdebd4",
    sortOrder: 4,
    objects: [
      { name: "chair", x: 38, y: 0, width: 62, drift: [8, -10] },
      { name: "lamp", x: 0, y: 8, width: 54, drift: [-10, 4] },
    ],
  },
  {
    id: "kreativnost",
    slug: "kreativnost",
    name: "Креативност и уметност",
    description: "Бои, четки и прибор за цртање, за почетници и за искусни раце.",
    accent: "#ffcfd8",
    sortOrder: 5,
    objects: [
      { name: "brush-red", x: 54, y: 0, width: 40, drift: [12, -14] },
      { name: "brush", x: 14, y: 0, width: 35, drift: [-6, -14] },
      { name: "felt-pens", x: 8, y: 43, width: 78, drift: [-12, 0] },
      { name: "watercolours", x: 0, y: 65, width: 100, drift: [6, 8] },
    ],
  },
  {
    id: "podaroci",
    slug: "podaroci",
    name: "Подароци",
    description: "Промотивни производи и корпоративни подароци за секоја прилика.",
    accent: "#dfd2ff",
    sortOrder: 6,
    objects: [
      { name: "gift", x: 2, y: 22, width: 88, drift: [0, -10] },
      { name: "pen", x: 66, y: 0, width: 32, drift: [12, -12] },
      { name: "clip", x: 78, y: 74, width: 20, rotate: 14, drift: [14, 8] },
    ],
  },
];
