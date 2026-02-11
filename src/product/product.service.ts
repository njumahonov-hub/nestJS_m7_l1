import { Injectable, NotFoundException } from "@nestjs/common";
import { CreateProductDto } from "./dto/create-product.dto";
import { UpdateProductDto } from "./dto/update-product.dto";


@Injectable()
export class ProductService {
    private products:any = [
        {
            id: 1,
            title: "laptop"
        }
    ]

    async getAllProducts():Promise<CreateProductDto[]> {
        return this.products
    }

    async addProduct(createProductDto: CreateProductDto):Promise<CreateProductDto> {
        this.products.push(createProductDto)
        return createProductDto
    }

    async getOneProduct(id: number){
       const foundedproduct = this.products.find((product) => product.id === +id)

       if(!foundedproduct) throw new NotFoundException("not found")
        return foundedproduct
    }
    
    async updateProduct(id: number, updateProductDto: UpdateProductDto): Promise<UpdateProductDto> {
       const foundedproduct = this.products.findIndex((product) => product.id === +id)

       if(foundedproduct === -1) throw new NotFoundException("not found")

        this.products[foundedproduct] = updateProductDto
        return this.products[foundedproduct]
    }


     async deleteProduct(id: number, ): Promise<{message: string}> {
       const foundedproduct = this.products.findIndex((product) => product.id === +id)

       if(foundedproduct === -1) throw new NotFoundException("not found")

        this.products.splice(foundedproduct, 1)
        return {message: "delete product"}
    }


}