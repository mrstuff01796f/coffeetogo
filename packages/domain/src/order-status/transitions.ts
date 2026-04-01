import type { OrderStatus } from '../entities';

const transitions: Record<OrderStatus, OrderStatus[]> = {
  payment_pending: ['paid', 'payment_failed'],
  payment_failed: [],
  paid: ['accepted', 'cancelled'],
  accepted: ['preparing', 'cancelled'],
  preparing: ['ready'],
  ready: ['completed'],
  completed: [],
  cancelled: [],
  refund_requested: [],
};

export function canTransition(from: OrderStatus, to: OrderStatus): boolean {
  return transitions[from].includes(to);
}

export function nextStatuses(from: OrderStatus): OrderStatus[] {
  return transitions[from];
}
