import { Module } from '@nestjs/common';
import { ProductModule } from './product/product.module';
import { ItemModule } from './item/item.module';

@Module({
  imports: [ProductModule, ItemModule],
})
export class AppModule {}
