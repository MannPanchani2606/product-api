const PRODUCT = {
  add: '/add',
  bulk_add: '/bulk-add',
  all: '/',
  by_id: '/:id',
  update_id: '/update/:id',
  delete_id: '/delete/:id',
};

const ORDER = {
  create: '/',
  webhook: '/webhook',
  history: '/history',
  invoice: '/invoice/:orderId',
};

const INVOICE = {
  pdf: '/:orderId',
};

const CART = {
  all: '/',
  add: '/add',
  remove: '/remove',
};

export { PRODUCT, ORDER, INVOICE, CART };
