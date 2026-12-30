import { Controller, Get, Param, ParseIntPipe, Query } from '@nestjs/common';
import { SearchProductsDto } from './dto/search-products.dto';
import { ProductsService } from './products.service';

@Controller('products')
export class ProductsController {
  constructor(private readonly productsService: ProductsService) {}

  /** GET /api/products?q=&category=&sellerId=&minPrice=&maxPrice=&sort=&page=&pageSize= */
  @Get()
  search(@Query() query: SearchProductsDto) {
    return this.productsService.search(query);
  }

  /** GET /api/products/categories (declared before :id so it is matched first) */
  @Get('categories')
  categories() {
    return this.productsService.categories();
  }

  /** GET /api/products/:id */
  @Get(':id')
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.productsService.findOne(id);
  }
}
