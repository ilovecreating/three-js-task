const NAMES = [
  'Apple Store', 'Starbucks', 'Фуд-корт', 'Zara', 'H&M',
  'Nike', 'Adidas', 'IKEA Mini', 'Samsung', 'Lego Store',
  'Puma', 'Uniqlo', 'Mango', 'Sephora', 'Pandora',
  'Gucci', 'Lacoste', 'Levi\'s', 'Tommy Hilfiger', 'Calvin Klein',
  'The North Face', 'New Balance', 'Reebok', 'Columbia', 'Timberland',
  'Gap', 'Bershka', 'Pull & Bear', 'Massimo Dutti', 'COS',
  'Oysho', 'Intimissimi', 'Calzedonia', 'Victoria\'s Secret', 'Bath & Body',
  'MAC Cosmetics', 'Clinique', 'Estée Lauder', 'L\'Occitane', 'Lush',
  'Аптека 36.6', 'Оптика', 'Связной', 'МВидео', 'DNS',
  'Книжный мир', 'Спортмастер', 'Декатлон', 'Askona', 'JYSK',
  'KFC', 'McDonald\'s', 'Burger King', 'Subway', 'Шоколадница',
  'Кофемания', 'Якитория', 'Тануки', 'Pizza Hut', 'Додо Пицца',
  'Cinnabon', 'Krispy Kreme', 'Baskin Robbins', 'Haagen-Dazs', 'Aroma Kava',
  'Wildberries Point', 'Ozon Point', 'Yandex Market', 'СДЭК', 'Почта',
  'Банк Тинькофф', 'Сбербанк', 'Альфа-Банк', 'ВТБ', 'Райффайзен',
  'Ателье', 'Химчистка', 'Ремонт обуви', 'Ключи & Замки', 'Фотосалон',
  'Gloria Jeans', 'Ostin', 'Befree', 'Love Republic', 'Concept Club',
  'Carlo Pazolini', 'Ecco', 'Crocs', 'Skechers', 'Converse',
  'Tous', 'Sokolov', 'Sunlight', 'Thomas Sabo', 'Swarovski',
  'Детский мир', 'Mothercare', 'Chicco', 'Hamleys', 'Смик',
];

const COLORS = [
  0xffaa00, 0x00aa55, 0xaa44aa, 0x4444aa, 0xaa4444,
  0x44aaaa, 0xaa8833, 0x6644cc, 0xcc6644, 0x44cc66,
  0x3388cc, 0xcc3388, 0x88cc33, 0x33cc88, 0x8833cc,
];

const SEED = [
  { id: 'shop_001', name: 'Apple Store', width: 4, depth: 4, color: 0xffaa00 },
  { id: 'shop_002', name: 'Starbucks', width: 3, depth: 3, color: 0x00aa55 },
  { id: 'food_003', name: 'Фуд-корт', width: 8, depth: 6, color: 0xaa44aa },
  { id: 'shop_004', name: 'Zara', width: 6, depth: 5, color: 0x4444aa },
  { id: 'shop_005', name: 'H&M', width: 6, depth: 5, color: 0xaa4444 },
];

function randomInt(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

export function generatePlaces(count = 100) {
  const result = [...SEED];

  for (let i = SEED.length; i < count; i++) {
    const idx = String(i + 1).padStart(3, '0');
    const prefix = Math.random() < 0.15 ? 'food' : 'shop';
    result.push({
      id: `${prefix}_${idx}`,
      name: NAMES[i] ?? `Shop ${idx}`,
      width: randomInt(3, 7),
      depth: randomInt(3, 6),
      color: COLORS[i % COLORS.length],
    });
  }

  return result;
}
