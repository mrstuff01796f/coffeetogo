import { AuthModule } from '../modules/auth/auth.module';
import { ShopsModule } from '../modules/shops/shops.module';
import { MenuModule } from '../modules/menu/menu.module';
import { CartModule } from '../modules/cart/cart.module';
import { OrdersModule } from '../modules/orders/orders.module';
import { PaymentsModule } from '../modules/payments/payments.module';
import { NotificationsModule } from '../modules/notifications/notifications.module';
import { IntegrationsModule } from '../modules/integrations/integrations.module';

export class AppModule {
  modules = [
    AuthModule,
    ShopsModule,
    MenuModule,
    CartModule,
    OrdersModule,
    PaymentsModule,
    NotificationsModule,
    IntegrationsModule,
  ];
}
