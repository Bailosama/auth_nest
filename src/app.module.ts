import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { AuthModule } from './auth/auth.module';
import { UserModule } from './user/user.module';
import { PrismaModule } from './prisma/prisma.module';
import { ProductModule } from './product/product.module';
import { CategoryModule } from './category/category.module';
import { CartModule } from './cart/cart.module';
import { CartItemModule } from './cart-item/cart-item.module';
import { OrderModule } from './order/order.module';
import { OrderItemModule } from './order-item/order-item.module';
import { RoleModule } from './role/role.module';

@Module({
  imports: [AuthModule, UserModule, PrismaModule, ProductModule, CategoryModule, CartModule, CartItemModule, OrderModule, OrderItemModule, RoleModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
