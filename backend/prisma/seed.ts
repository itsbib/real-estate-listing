import { PrismaPg } from '@prisma/adapter-pg';
import { PrismaClient } from '@prisma/client';
import * as dotenv from 'dotenv';
import * as path from 'path';

dotenv.config({ path: path.resolve(__dirname, '../.env') });

const databaseUrl = process.env.DATABASE_URL;
if (!databaseUrl) {
  throw new Error('DATABASE_URL is not defined in environment variables');
}

const adapter = new PrismaPg({
  connectionString: databaseUrl,
});

const prisma = new PrismaClient({ adapter });

async function main() {
  try {
    const agents = await prisma.agent.createMany({
      data: [
        {
          id: '1',
          name: 'Ram Bahadur',
          email: 'ram@bahadur.com',
        },
        {
          id: '2',
          name: 'Test User',
          email: 'test@user.com',
        },
      ],
      skipDuplicates: true,
    });

    await prisma.property.createMany({
      data: [
        {
          id: 'p1',
          title: 'Luxury Apartment',
          description: 'Spacious 3-bedroom apartment with modern amenities',
          price: 500000,
          bedrooms: 3,
          bathrooms: 2,
          propertyType: 'apartment',
          suburb: 'Bhaktapur',
          internalNotes: 'High demand area',
          agentId: '1',
        },
        {
          id: 'p2',
          title: 'Cozy Family House',
          description: 'Nice family house with garden and garage',
          price: 3000000,
          bedrooms: 4,
          bathrooms: 3,
          propertyType: 'house',
          suburb: 'Kathmandu',
          internalNotes: null,
          agentId: '2',
        },
        {
          id: 'p3',
          title: 'Modern Studio',
          description:
            'Compact studio apartment perfect for singles or students',
          price: 150000,
          bedrooms: 1,
          bathrooms: 1,
          propertyType: 'apartment',
          suburb: 'Lalitpur',
          internalNotes: 'Ideal for short-term rental',
          agentId: '1',
        },
        {
          id: 'p4',
          title: 'Room for rent',
          description: '3bhk room for rent for medium family',
          price: 42000,
          bedrooms: 3,
          bathrooms: 1,
          propertyType: 'rental',
          suburb: 'Kathmandu',
          internalNotes: 'Great for rentals',
          agentId: '2',
        },
        {
          id: 'p5',
          title: 'Cozy Family House',
          description: 'Townhouse with small backyard and garage',
          price: 420000,
          bedrooms: 3,
          bathrooms: 2,
          propertyType: 'house',
          suburb: 'Lalitpur',
          internalNotes: null,
          agentId: '2',
        },
        {
          id: 'p6',
          title: 'Apartment for sale',
          description: 'Best luxury apartment for sale in lalipur',
          price: 1500000,
          bedrooms: 4,
          bathrooms: 2,
          propertyType: 'apartment',
          suburb: 'Lalitpur',
          internalNotes: 'Luxury market segment',
          agentId: '1',
        },
      ],
      skipDuplicates: true,
    });

    console.log('Seeding finished successfully!');
  } catch (e) {
    console.error('Error during seeding:', e);
    throw e;
  }
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
