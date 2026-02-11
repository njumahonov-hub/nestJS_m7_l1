import { Module } from "@nestjs/common";
import { ProductController } from "./product.controller";
import { ProductService } from "./product.service";
import { ConfigModule } from "@nestjs/config";

@Module({
    imports: [  ConfigModule.forRoot({
      isGlobal: true,
    }),],
    controllers: [ProductController],
    providers: [ProductService],
    exports: []
})

export class ProductModule {}