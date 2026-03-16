import type { MenuItem, Shop } from '../types';

export const shops: Shop[] = [
  {
    id: '1', name: 'Skuratov', area: 'Патрики', nearestMetro: 'Маяковская', etaMin: 8, open: true, orderEnabled: true, specialty: true,
    description: 'Утренняя specialty-точка с сильным потоком самовывоза.', address: 'Большая Бронная, 23', tags: ['Можно заказать', 'Рядом с метро'],
    cover: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?q=80&w=1200&auto=format&fit=crop',
  },
  {
    id: '2', name: 'ABC Coffee Roasters', area: 'Чистые пруды', nearestMetro: 'Чистые пруды', etaMin: 10, open: true, orderEnabled: true, specialty: true,
    description: 'Фильтр, классика и спокойный поток повторных заказов.', address: 'Мясницкая, 18', tags: ['Можно заказать', 'Фильтр'],
    cover: 'https://images.unsplash.com/photo-1509042239860-f550ce710b93?q=80&w=1200&auto=format&fit=crop',
  },
];

export const menu: MenuItem[] = [
  {
    id: 'm1', shopId: '1', name: 'Капучино', description: 'Мягкий эспрессо и молоко.', price: 260, category: 'Эспрессо',
    sizes: [{ id: 's1', label: '250 мл', priceDelta: 0 }, { id: 's2', label: '350 мл', priceDelta: 40 }],
    milks: [{ id: 'milk1', label: 'Обычное', priceDelta: 0 }, { id: 'milk2', label: 'Овсяное', priceDelta: 70 }],
    extras: [{ id: 'e1', label: 'Extra shot', priceDelta: 60 }],
  },
  { id: 'm2', shopId: '1', name: 'Фильтр', description: 'Батч-брю.', price: 230, category: 'Фильтр', sizes: [{ id: 's4', label: '300 мл', priceDelta: 0 }] },
  { id: 'm3', shopId: '2', name: 'Латте', description: 'Классический латте.', price: 290, category: 'Эспрессо', sizes: [{ id: 's6', label: '300 мл', priceDelta: 0 }] },
];

export const orderHistorySeed = [
  { id: 'h1', shop: 'Skuratov', item: 'Капучино 250 мл · овсяное', price: 330, date: 'Сегодня, 08:42' },
  { id: 'h2', shop: 'ABC Coffee Roasters', item: 'Фильтр 300 мл', price: 240, date: 'Вчера, 09:10' },
];
