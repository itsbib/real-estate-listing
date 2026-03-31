import { Controller, Get, Param, Query, Req } from '@nestjs/common';
import { ListingsService } from './listings.service';

@Controller('listings')
export class ListingsController {
  constructor(private readonly listingsService: ListingsService) {}

  @Get()
  async findAll(@Query() query) {
    const isAdmin = query.isAdmin == 'true';
    return await this.listingsService.findAll(query, isAdmin);
  }

  @Get(':id')
  async findOne(
    @Param('id') id: string,
    @Query('isAdmin') isAdminQuery?: string,
  ) {
    const isAdmin = isAdminQuery === 'true';
    return await this.listingsService.findOne(id, isAdmin);
  }
}
