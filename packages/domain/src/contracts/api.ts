export type ShopsApi = {
  'GET /shops': unknown;
  'GET /shops/:id': unknown;
  'GET /shops?metro=...': unknown;
};

export type MenuApi = {
  'GET /shops/:id/menu': unknown;
};

export type CartApi = {
  'POST /cart/items': unknown;
  'PATCH /cart/items/:id': unknown;
  'DELETE /cart/items/:id': unknown;
  'GET /cart': unknown;
};

export type OrdersApi = {
  'POST /orders/create-from-payment': unknown;
  'GET /orders/:id': unknown;
  'GET /orders/history': unknown;
  'PATCH /orders/:id/status': unknown;
};

export type PaymentsApi = {
  'POST /payments/create': unknown;
  'POST /payments/webhook': unknown;
  'GET /payments/:id/status': unknown;
};
