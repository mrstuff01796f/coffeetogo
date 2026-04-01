import type { OrderStatus } from '../types';

export function rub(value: number) {
  return new Intl.NumberFormat('ru-RU', { style: 'currency', currency: 'RUB', maximumFractionDigits: 0 }).format(value);
}

export function orderStatusMeta(status: OrderStatus) {
  switch (status) {
    case 'accepted': return { label: 'Заказ принят', hint: 'Кофейня подтвердила заказ', progress: 33 };
    case 'preparing': return { label: 'Готовится', hint: 'Бариста собирает напиток', progress: 66 };
    case 'ready': return { label: 'Готов', hint: 'Можно забирать без очереди', progress: 100 };
    default: return { label: 'Нет активного заказа', hint: '', progress: 0 };
  }
}
