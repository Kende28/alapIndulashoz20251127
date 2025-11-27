import { Body, Controller, Delete, Get, Param, Post, Put } from '@nestjs/common';
import { ProductService } from './product.service';
import { CreateProductDto } from './dto/create-product.dto';
import { UpdateProductDto } from './dto/update-product.dto';

@Controller('product')
export class ProductController {
    constructor(private productService: ProductService){}

    @Get()
    async getAll(){
        return this.productService.findAll();
    }

    @Get(':id')
    async getOne(@Param('id') id: string){
      return this.productService.findOne(Number(id))
    }

    @Post()
    async create(@Body() body: CreateProductDto) {
      return this.productService.create(body)
    }

    @Put(':id')
    async update(@Param('id') id: string, @Body() body: UpdateProductDto) {
      return this.productService.update(Number(id), body)
    }

    @Delete(':id')
    async delete(@Param('id') id: string) {
      return this.productService.delete(Number(id))
    }

    @Post('mintaadat')
    async createMintaAdat() {

    }
}
