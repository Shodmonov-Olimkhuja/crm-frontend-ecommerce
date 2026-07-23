// Тестовые данные для прототипа. В реальном продукте — из API.

export const tables = [
  { id: 3, zone: 'Зал' }, { id: 7, zone: 'Зал' }, { id: 12, zone: 'Терраса' },
  { id: 5, zone: 'Зал' }, { id: 9, zone: 'Бар' }, { id: 14, zone: 'Терраса' },
]

export const orders = [
  {
    id: '0142', table: 7, waiter: 'Аня', status: 'new', opened: '18:32', total: 4280,
    items: [
      { name: 'Цезарь с курицей', qty: 2, note: '' },
      { name: 'Морс клюквенный', qty: 2, note: '' },
      { name: 'Стейк рибай', qty: 1, note: 'medium rare' },
    ],
  },
  {
    id: '0143', table: 3, waiter: 'Игорь', status: 'cooking', opened: '18:20', total: 2150,
    items: [
      { name: 'Паста карбонара', qty: 1, note: 'без бекона' },
      { name: 'Тирамису', qty: 1, note: '' },
      { name: 'Эспрессо', qty: 2, note: '' },
    ],
  },
  {
    id: '0144', table: 12, waiter: 'Аня', status: 'cooking', opened: '18:15', total: 6890,
    items: [
      { name: 'Плато морепродуктов', qty: 1, note: '' },
      { name: 'Бутылка Шабли', qty: 1, note: '' },
      { name: 'Оливки', qty: 1, note: '' },
    ],
  },
  {
    id: '0145', table: 9, waiter: 'Марат', status: 'ready', opened: '18:05', total: 1340,
    items: [
      { name: 'Бургер classic', qty: 1, note: 'без лука' },
      { name: 'Картофель фри', qty: 1, note: '' },
      { name: 'Кола', qty: 1, note: '' },
    ],
  },
  {
    id: '0146', table: 5, waiter: 'Игорь', status: 'served', opened: '17:48', total: 3120,
    items: [
      { name: 'Суп дня', qty: 2, note: '' },
      { name: 'Хлебная корзина', qty: 1, note: '' },
    ],
  },
  {
    id: '0147', table: 14, waiter: 'Марат', status: 'new', opened: '18:34', total: 990,
    items: [
      { name: 'Лимонад домашний', qty: 3, note: '' },
    ],
  },
]

export const statusMeta = {
  new:     { label: 'Новый',     color: '#C69749' },
  cooking: { label: 'Готовится', color: '#D1495B' },
  ready:   { label: 'Готов',     color: '#6B9080' },
  served:  { label: 'Подан',     color: '#8B9490' },
}

export const statusFlow = ['new', 'cooking', 'ready', 'served']

export const inventory = [
  { id: 1, name: 'Говяжья вырезка', unit: 'кг', stock: 4.2, min: 8, supplier: 'МясоПром', unitCost: 1450 },
  { id: 2, name: 'Лосось охлаждённый', unit: 'кг', stock: 6.5, min: 5, supplier: 'СеаФуд Дистр.', unitCost: 2100 },
  { id: 3, name: 'Мука пшеничная в/с', unit: 'кг', stock: 38, min: 20, supplier: 'Агрозакупка', unitCost: 62 },
  { id: 4, name: 'Пармезан', unit: 'кг', stock: 1.1, min: 3, supplier: 'ИталДеликатес', unitCost: 2800 },
  { id: 5, name: 'Томаты черри', unit: 'кг', stock: 9, min: 6, supplier: 'ОвощБаза №2', unitCost: 320 },
  { id: 6, name: 'Оливковое масло Extra Virgin', unit: 'л', stock: 12, min: 8, supplier: 'ИталДеликатес', unitCost: 890 },
  { id: 7, name: 'Молоко 3.2%', unit: 'л', stock: 22, min: 15, supplier: 'МолокоЛюкс', unitCost: 95 },
  { id: 8, name: 'Креветки тигровые', unit: 'кг', stock: 2.8, min: 4, supplier: 'СеаФуд Дистр.', unitCost: 1980 },
]

export const purchaseOrders = [
  { id: 'ЗК-104', supplier: 'МясоПром', status: 'В пути', eta: '22 июля', sum: 48300 },
  { id: 'ЗК-105', supplier: 'ИталДеликатес', status: 'Черновик', eta: '—', sum: 15600 },
  { id: 'ЗК-103', supplier: 'СеаФуд Дистр.', status: 'Доставлен', eta: '20 июля', sum: 62100 },
]

export const staff = [
  { id: 1, name: 'Аня Соколова', role: 'Официант', shiftStart: '12:00', shiftEnd: '22:00', status: 'на смене' },
  { id: 2, name: 'Игорь Петров', role: 'Официант', shiftStart: '14:00', shiftEnd: '00:00', status: 'на смене' },
  { id: 3, name: 'Марат Юсупов', role: 'Бармен', shiftStart: '16:00', shiftEnd: '02:00', status: 'на смене' },
  { id: 4, name: 'Дарья Ким', role: 'Су-шеф', shiftStart: '10:00', shiftEnd: '20:00', status: 'на смене' },
  { id: 5, name: 'Олег Ткачук', role: 'Шеф-повар', shiftStart: '10:00', shiftEnd: '22:00', status: 'на смене' },
  { id: 6, name: 'Света Бондаренко', role: 'Официант', shiftStart: '18:00', shiftEnd: '02:00', status: 'скоро выход' },
  { id: 7, name: 'Павел Гриценко', role: 'Повар', shiftStart: '10:00', shiftEnd: '18:00', status: 'смена закончена' },
]

export const revenueByDay = [
  { day: 'Пн', revenue: 182000, guests: 96 },
  { day: 'Вт', revenue: 165000, guests: 88 },
  { day: 'Ср', revenue: 198000, guests: 104 },
  { day: 'Чт', revenue: 221000, guests: 118 },
  { day: 'Пт', revenue: 342000, guests: 176 },
  { day: 'Сб', revenue: 398000, guests: 205 },
  { day: 'Вс', revenue: 289000, guests: 151 },
]

export const expenseBreakdown = [
  { category: 'Продукты', value: 412000 },
  { category: 'Зарплаты', value: 380000 },
  { category: 'Аренда', value: 150000 },
  { category: 'Коммунальные', value: 42000 },
  { category: 'Прочее', value: 38000 },
]

export const topDishes = [
  { name: 'Стейк рибай', sold: 84, revenue: 268800 },
  { name: 'Плато морепродуктов', sold: 41, revenue: 282490 },
  { name: 'Паста карбонара', sold: 132, revenue: 178200 },
  { name: 'Бургер classic', sold: 156, revenue: 187200 },
  { name: 'Цезарь с курицей', sold: 118, revenue: 165200 },
]
