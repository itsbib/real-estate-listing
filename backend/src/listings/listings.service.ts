import { Injectable } from '@nestjs/common';

@Injectable()
<<<<<<< Updated upstream
export class ListingsService {}
=======
export class ListingsService {
  constructor(private prisma: PrismaService) {}

  async findAll(query: any, isAdmin: boolean) {
    const {
      price_min,
      price_max,
      beds,
      baths,
      type,
      suburb,
      keyword,
      page = 1,
      limit = 10,
    } = query;

    const listings = await this.prisma.property.findMany({
      where: {
        price: {
          gte: price_min ? Number(price_min) : undefined,
          lte: price_max ? Number(price_max) : undefined,
        },
        bedrooms: beds ? Number(beds) : undefined,
        bathrooms: baths ? Number(baths) : undefined,
        propertyType: type
          ? { contains: type, mode: 'insensitive' }
          : undefined,
        suburb: suburb ? { contains: suburb, mode: 'insensitive' } : undefined,
        OR: keyword
          ? [
              { title: { contains: keyword, mode: 'insensitive' } },
              { description: { contains: keyword, mode: 'insensitive' } },
            ]
          : undefined,
      },
      include: { agent: true },
      skip: (page - 1) * limit,
      take: Number(limit),
    });

    return listings.map((listing) =>
      isAdmin ? listing : { ...listing, internalNotes: undefined },
    );
  }

  async findOne(id: string, isAdmin: boolean) {
    const listing = await this.prisma.property.findUnique({
      where: { id },
      include: { agent: true },
    });

    if (!isAdmin && listing) {
      delete listing.internalNotes;
    }

    return listing;
  }
}
>>>>>>> Stashed changes
