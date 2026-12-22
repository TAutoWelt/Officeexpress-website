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
      { name: "binder", x: 30, y: 4, width: 34, drift: [0, -14] },
      { name: "sticky", x: 60, y: 50, width: 36, drift: [14, 6] },
      { name: "clip-red", x: 72, y: 8, width: 15, rotate: 12, drift: [12, -12] },
      { name: "pen", x: 4, y: 26, width: 32, rotate: -14, drift: [-14, 4] },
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
      { name: "notebook-blue", x: 26, y: 8, width: 46, drift: [0, -12] },
      { name: "pencil", x: 58, y: 14, width: 40, rotate: 14, drift: [14, -8] },
      { name: "eraser", x: 4, y: 54, width: 27, drift: [-12, 8] },
      { name: "sharpener", x: 66, y: 68, width: 26, drift: [12, 10] },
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
      { name: "calculator", x: 40, y: 2, width: 52, drift: [8, -12] },
      { name: "stapler", x: 2, y: 56, width: 56, drift: [-12, 8] },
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
      { name: "chair", x: 42, y: 0, width: 50, drift: [8, -10] },
      { name: "lamp", x: 2, y: 20, width: 46, drift: [-10, 4] },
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
      { name: "palette", x: 14, y: 24, width: 74, drift: [-6, 8] },
      { name: "brush", x: 56, y: 0, width: 38, rotate: 10, drift: [12, -14] },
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
      { name: "gift", x: 24, y: 6, width: 58, drift: [0, -14] },
      { name: "sphere-yellow", x: 4, y: 62, width: 20, drift: [-14, 6] },
      { name: "clip", x: 82, y: 50, width: 14, rotate: 20, drift: [14, 8] },
    ],
  },
];
