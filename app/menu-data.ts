export type MenuLanguage = "en" | "gu";

type MenuPrice = {
  label: { en: string; gu: string } | null;
  amount: number | null;
};

type MenuItem = {
  name: { en: string; gu: string };
  prices: MenuPrice[];
};

type MenuCategory = {
  id: string;
  name: { en: string; gu: string };
  image: {
    src: string;
    alt: { en: string; gu: string };
  };
  items: MenuItem[];
};

const price = (amount: number | null, en = "", gu = ""): MenuPrice => ({
  label: en ? { en, gu } : null,
  amount,
});

const item = (
  en: string,
  gu: string,
  ...prices: MenuPrice[]
): MenuItem => ({ name: { en, gu }, prices });

export const menuCategories: MenuCategory[] = [
  {
    id: "dabeli",
    name: { en: "Dabeli", gu: "દાબેલી" },
    image: {
      src: "/menu/dabeli-user.png",
      alt: { en: "Dabeli bun filled with spiced potato, sev, and pomegranate", gu: "મસાલેદાર બટાકા, સેવ અને દાડમથી ભરેલી દાબેલી" },
    },
    items: [
      item("Dabeli", "દાબેલી", price(25, "Oil", "ઓઈલ"), price(30, "Butter", "બટર"), price(50, "Cheese", "ચીઝ")),
      item("Mayonnaise Dabeli", "માયોનિઝ દાબેલી", price(null, "Oil", "ઓઈલ"), price(40, "Butter", "બટર"), price(60, "Cheese", "ચીઝ")),
    ],
  },
  {
    id: "puff",
    name: { en: "Puff", gu: "પફ" },
    image: {
      src: "/menu/puff-user.png",
      alt: { en: "Flaky puff pastry served with chutney", gu: "ચટણી સાથે પીરસેલી પડવાળી પફ પેસ્ટ્રી" },
    },
    items: [
      item("Regular Puff", "રેગ્યુલર પફ", price(20, "Regular", "રેગ્યુલર"), price(30, "Butter", "બટર"), price(50, "Cheese", "ચીઝ")),
      item("Chinese Puff", "ચાઇનીજ પફ", price(30, "Regular", "રેગ્યુલર"), price(40, "Butter", "બટર"), price(50, "Cheese", "ચીઝ")),
      item("Mayonnaise Puff", "માયોનિઝ પફ", price(null, "Regular", "રેગ્યુલર"), price(40, "Butter", "બટર"), price(60, "Cheese", "ચીઝ")),
      item("Schezwan Puff", "સેઝવાન પફ", price(null, "Regular", "રેગ્યુલર"), price(40, "Butter", "બટર"), price(60, "Cheese", "ચીઝ")),
      item("Garlic Puff", "ગ્રાલીક પફ", price(null, "Regular", "રેગ્યુલર"), price(40, "Butter", "બટર"), price(60, "Cheese", "ચીઝ")),
      item("Tandoori Puff", "તંદુરી પફ", price(null, "Regular", "રેગ્યુલર"), price(40, "Butter", "બટર"), price(60, "Cheese", "ચીઝ")),
      item("Masala Puff", "મસાલા પફ", price(null, "Regular", "રેગ્યુલર"), price(40, "Butter", "બટર"), price(60, "Cheese", "ચીઝ")),
      item("Paneer Masala Puff", "પનીર મસાલા પફ", price(null, "Regular", "રેગ્યુલર"), price(50, "Butter", "બટર"), price(70, "Cheese", "ચીઝ")),
    ],
  },
  {
    id: "farali",
    name: { en: "Farali", gu: "ફરાળી" },
    image: {
      src: "/menu/farali.jpg",
      alt: { en: "Golden Indian potato tikki served with chutney", gu: "ચટણી સાથે પીરસેલી ભારતીય બટાકાની ટિક્કી" },
    },
    items: [item("Sabudana Vada Tikki", "સાબુદાણા વડાટીકી", price(60))],
  },
  {
    id: "pizza-hardbase",
    name: { en: "Pizza · Hardbase", gu: "પીઝા · હાર્ડબેઝ" },
    image: {
      src: "/menu/pizza.jpg",
      alt: { en: "Vegetable pizza topped with cheese", gu: "ચીઝ અને શાકભાજી સાથેનો પીઝા" },
    },
    items: [
      item("Italian Pizza", "ઇટાલીયન પીઝા", price(120, "Cheese", "ચીઝ")),
      item("Veg Pizza", "વેજ પીઝા", price(120, "Cheese", "ચીઝ")),
      item("Chocolate Pizza", "ચોકલેટ પીઝા", price(120, "Cheese", "ચીઝ")),
    ],
  },
  {
    id: "pizza-soft-base",
    name: { en: "Pizza · Soft Base & Cheese Bake", gu: "પીઝા · સોફ્ટ બેઝ અને ચીઝ બેક" },
    image: {
      src: "/menu/pizza-soft-base.jpg",
      alt: { en: "Vegetable pizza topped with cheese", gu: "ચીઝ સાથેનો શાકભાજી પીઝા" },
    },
    items: [
      item("Margherita", "માર્ગરીટા", price(100)),
      item("Sweet Corn Pizza", "સ્વીટ કોન પીઝા", price(110)),
      item("Italian Pizza", "ઇટાલીયન પીઝા", price(120)),
      item("Veg Margherita", "વેજ માર્ગરીટા", price(120)),
      item("Chilli Hot & Spicy", "ચીલી હોટ & સ્પાઇસી", price(120)),
      item("Chocolate Pizza", "ચોકલેટ પીઝા", price(130)),
      item("American Garden", "અમેરીકન ગાર્ડન", price(140)),
      item("Tandoori Paneer", "તંદુરી પનીર", price(150)),
      item("Special Tasty", "સ્પે. ટેસ્ટી", price(170)),
      item("Extra Cheese", "એક્સ્ટ્રા ચીઝ", price(20)),
    ],
  },
  {
    id: "burger",
    name: { en: "Burger", gu: "બર્ગર" },
    image: {
      src: "/menu/burger-user.png",
      alt: { en: "Burger with lettuce, tomato, and cheese", gu: "લેટિસ, ટામેટાં અને ચીઝ સાથેનો બર્ગર" },
    },
    items: [
      item("Veg Burger", "વેજ બર્ગર", price(50, "Regular", "રેગ્યુલર"), price(70, "Cheese", "ચીઝ")),
      item("Veg Mayo Burger", "વેજ માયો બર્ગર", price(60, "Regular", "રેગ્યુલર"), price(80, "Cheese", "ચીઝ")),
      item("Tandoori Burger", "તંદુરી બર્ગર", price(60, "Regular", "રેગ્યુલર"), price(80, "Cheese", "ચીઝ")),
      item("Schezwan Burger", "સેજવાન બર્ગર", price(60, "Regular", "રેગ્યુલર"), price(80, "Cheese", "ચીઝ")),
      item("Garlic Burger", "ગાર્લીક બર્ગર", price(60, "Regular", "રેગ્યુલર"), price(80, "Cheese", "ચીઝ")),
    ],
  },
  {
    id: "garlic-bread",
    name: { en: "Garlic Bread · 4 pcs", gu: "ગાર્લીક બ્રેડ · 4 નંગ" },
    image: {
      src: "/menu/garlic-bread-user.png",
      alt: { en: "Toasted garlic bread slices with herbs", gu: "જડીબુટ્ટીઓ સાથે ટોસ્ટ કરેલી ગાર્લીક બ્રેડની સ્લાઇસ" },
    },
    items: [
      item("Plain Garlic Bread", "પ્લેન ગાર્લીક બ્રેડ", price(100)),
      item("Cheese Garlic Bread", "ચીઝ ગાર્લીક બ્રેડ", price(120)),
      item("Special Tasty Garlic Bread", "સ્પે. ટેસ્ટી ગાર્લીક બ્રેડ", price(140)),
    ],
  },
  {
    id: "slice",
    name: { en: "Slice", gu: "સ્લાઇસ" },
    image: {
      src: "/menu/slice.jpg",
      alt: { en: "Slices of toasted bread", gu: "ટોસ્ટ કરેલી બ્રેડની સ્લાઇસ" },
    },
    items: [
      item("Butter Slice", "બટર સ્લાઇસ", price(20)),
      item("Butter Jam Slice", "બટર જામ સ્લાઇસ", price(20)),
      item("Shingsev Slice", "શીંગસેવ સ્લાઇસ", price(20)),
      item("Butter Jam Shingsev Slice", "બટરજામ શીંગસેવ સ્લાઇસ", price(30)),
      item("Chocolate Slice", "ચોકલેટ સ્લાઇસ", price(30)),
      item("Cheese Slice", "ચીઝ સ્લાઇસ", price(30)),
      item("Cheese Jam / Cheese Chocolate Slice", "ચીઝ જામ / ચીઝ ચોકલેટ સ્લાઇસ", price(40)),
    ],
  },
  {
    id: "maska-bun",
    name: { en: "Maska Bun", gu: "મસ્કાબન" },
    image: {
      src: "/menu/maska-bun-user.png",
      alt: { en: "Sliced maska bun with butter", gu: "બટર લગાવેલું કાપેલું મસ્કા બન" },
    },
    items: [
      item("Butter Maska Bun", "બટર મસ્કાબન", price(20)),
      item("Butter Jam Maska Bun", "બટરજામ મસ્કાબન", price(30)),
      item("Chocolate Maska Bun", "ચોકલેટ મસ્કાબન", price(40)),
      item("Cheese Maska Bun", "ચીઝ મસ્કાબન", price(50)),
      item("Cheese Jam Maska Bun", "ચીઝ જામ મસ્કાબન", price(60)),
      item("Cheese Chocolate Maska Bun", "ચીઝ ચોકલેટ મસ્કાબન", price(60)),
    ],
  },
  {
    id: "vada-pav",
    name: { en: "Vada Pav", gu: "વડાપાંઉ" },
    image: {
      src: "/menu/vada-pav.jpg",
      alt: { en: "Vada pav with chutneys", gu: "ચટણી સાથેનો વડાપાંઉ" },
    },
    items: [
      item("Vada Pav", "વડાપાંઉ", price(30, "Oil", "ઓઈલ"), price(40, "Butter", "બટર"), price(50, "Cheese", "ચીઝ")),
      item("Schezwan Vada Pav", "સેઝવાન વડાપાંઉ", price(null, "Oil", "ઓઈલ"), price(50, "Butter", "બટર"), price(60, "Cheese", "ચીઝ")),
      item("Tandoori Vada Pav", "તંદુરી વડાપાં.", price(null, "Oil", "ઓઈલ"), price(50, "Butter", "બટર"), price(60, "Cheese", "ચીઝ")),
      item("Mayonnaise Vada Pav", "માયોનિઝ વડાપાંઉ", price(null, "Oil", "ઓઈલ"), price(50, "Butter", "બટર"), price(60, "Cheese", "ચીઝ")),
    ],
  },
  {
    id: "sandwich",
    name: { en: "Sandwich", gu: "સેન્ડવીચ" },
    image: {
      src: "/menu/sandwich.jpg",
      alt: { en: "Grilled vegetable sandwiches", gu: "ગ્રીલ કરેલી વેજ સેન્ડવીચ" },
    },
    items: [
      item("Bread Butter*", "બ્રેડ બટર*", price(30, "Regular", "રેગ્યુલર"), price(40, "Toast", "ટોસ્ટ")),
      item("Chutney Sandwich", "ચટણી સેન્ડવીચ", price(30, "Regular", "રેગ્યુલર"), price(40, "Toast", "ટોસ્ટ")),
      item("Butter Jam Sandwich", "બટરજામ સેન્ડવીચ", price(30, "Regular", "રેગ્યુલર"), price(null, "Toast", "ટોસ્ટ")),
      item("Aloo Matar Sandwich", "આલુ મટર સેન્ડવીચ", price(40, "Regular", "રેગ્યુલર"), price(50, "Toast", "ટોસ્ટ")),
      item("Veg Sandwich", "વેજ સેન્ડવીચ", price(40, "Regular", "રેગ્યુલર"), price(50, "Toast", "ટોસ્ટ")),
      item("Veg Mayonnaise Sandwich", "વેજ. મોયાનીઝ સેન્ડવીચ", price(50, "Regular", "રેગ્યુલર"), price(70, "Toast", "ટોસ્ટ")),
      item("Chocolate Sandwich", "ચોકલેટ સેન્ડવીચ", price(40, "Regular", "રેગ્યુલર"), price(null, "Toast", "ટોસ્ટ")),
      item("Aloo Veg Mix", "આલુ વેજ. મીક્ષ", price(50, "Regular", "રેગ્યુલર"), price(70, "Toast", "ટોસ્ટ")),
      item("Cheese Sandwich", "ચીઝ સેન્ડવીચ", price(50, "Regular", "રેગ્યુલર"), price(70, "Toast", "ટોસ્ટ")),
      item("Cheese Jam Sandwich", "ચીઝ જામ સેન્ડવીચ", price(50, "Regular", "રેગ્યુલર"), price(null, "Toast", "ટોસ્ટ")),
      item("Cheese Chocolate", "ચીઝ ચોકલેટ", price(50, "Regular", "રેગ્યુલર"), price(null, "Toast", "ટોસ્ટ")),
      item("Veg Cheese Sandwich", "વેજ. ચીઝ સેન્ડવીચ", price(60, "Regular", "રેગ્યુલર"), price(80, "Toast", "ટોસ્ટ")),
      item("Aloo Cheese Sandwich", "આલુ ચીઝ સેન્ડવીચ", price(60, "Regular", "રેગ્યુલર"), price(80, "Toast", "ટોસ્ટ")),
      item("Mexican Cheese Sandwich", "મેક્સીકન ચીઝ સેન્ડવીચ", price(null, "Regular", "રેગ્યુલર"), price(90, "Toast", "ટોસ્ટ")),
      item("Cheese Chilli Sandwich", "ચીઝ ચીલ્લી સેન્ડવીચ", price(null, "Regular", "રેગ્યુલર"), price(90, "Toast", "ટોસ્ટ")),
      item("Cheese Tandoori Paneer", "ચીઝ તંદુરી પનીર", price(null, "Regular", "રેગ્યુલર"), price(90, "Toast", "ટોસ્ટ")),
      item("Pizza Sandwich", "પીઝા સેન્ડવીચ", price(null, "Regular", "રેગ્યુલર"), price(90, "Toast", "ટોસ્ટ")),
      item("Ghughra Sandwich", "ઘુઘરા સેન્ડવીચ", price(null, "Regular", "રેગ્યુલર"), price(90, "Toast", "ટોસ્ટ")),
      item("Tasty Special Cheese Garlic Sandwich", "ટેસ્ટી.સ્પે.ચીઝ ગ્રાલીક સેન્ડવીચ", price(null, "Regular", "રેગ્યુલર"), price(80, "Toast", "ટોસ્ટ")),
    ],
  },
  {
    id: "jumbo-grill",
    name: { en: "Jumbo Grill Sandwich · 3 layers", gu: "જમ્બો ગ્રીલ સેન્ડવીચ · 3 લેયર" },
    image: {
      src: "/menu/jumbo-grill.jpg",
      alt: { en: "Grilled club sandwiches cut into triangles", gu: "ત્રિકોણમાં કાપેલી ગ્રીલ્ડ ક્લબ સેન્ડવીચ" },
    },
    items: [
      item("Club Sandwich", "કલ્બ સેન્ડવીચ", price(120)),
      item("Tandoori Paneer Club", "તંદુરી પનીર કલ્બ", price(140)),
      item("Mexican Club", "મેક્સીકન કલ્બ", price(140)),
      item("Italian Sandwich", "ઇટાલીયન સેન્ડવીચ", price(140)),
      item("American Club", "અમેરીકન કલ્બ", price(140)),
      item("Jungli Club", "જંગલી કલ્બ", price(140)),
      item("Special Tasty Sandwich", "સ્પે. ટેસ્ટી સેન્ડવીચ", price(160)),
    ],
  },
  {
    id: "bhel",
    name: { en: "Bhel", gu: "ભેળ" },
    image: {
      src: "/menu/bhel.jpg",
      alt: { en: "Puffed rice bhel with fresh toppings", gu: "તાજા ટોપિંગ્સ સાથેની મમરા ભેળ" },
    },
    items: [
      item("Special Bhel", "સ્પે. ભેળ", price(40, "Regular", "રેગ્યુલર"), price(60, "Cheese", "ચીઝ")),
      item("Jain Bhel", "જૈન ભેળ", price(40, "Regular", "રેગ્યુલર"), price(60, "Cheese", "ચીઝ")),
      item("Farali Bhel", "ફરાળી ભેળ", price(50, "Regular", "રેગ્યુલર"), price(70, "Cheese", "ચીઝ")),
    ],
  },
  {
    id: "french-fry",
    name: { en: "French Fry", gu: "ફેન્ચ ફ્રાય" },
    image: {
      src: "/menu/fries.jpg",
      alt: { en: "Golden French fries", gu: "કરકરા ફ્રેન્ચ ફ્રાય" },
    },
    items: [
      item("Salted French Fry", "સોલ્ટેડ ફેન્ચ ફ્રાય", price(60)),
      item("Chaat Masala French Fry", "ચાટ મસાલા ફેન્ચ ફ્રાય", price(60)),
      item("Peri Peri French Fry", "પેરીપેરી ફેન્ચ ફ્રાય", price(70)),
      item("Masala French Fry", "મસાલા ફેન્ચ ફ્રાય", price(70)),
    ],
  },
  {
    id: "momos",
    name: { en: "Momos · 5 pcs, fried", gu: "મોમોસ · 5 નંગ, ફ્રાય" },
    image: {
      src: "/menu/momos.jpg",
      alt: { en: "A plate of momos and dumplings", gu: "મોમોસ અને ડમ્પલિંગ્સની પ્લેટ" },
    },
    items: [
      item("Veg Momos", "વેજ મોમોસ", price(70)),
      item("Schezwan Momos", "સેજવાન મોમોસ", price(70)),
      item("Cheese Paneer Momos", "ચીઝ પનીર મોમોસ", price(90)),
      item("Paneer Tikka", "પનીર ટીકા", price(90)),
    ],
  },
];
