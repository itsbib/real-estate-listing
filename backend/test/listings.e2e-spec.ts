import 'dotenv/config';
import { Test, TestingModule } from '@nestjs/testing';
import { INestApplication } from '@nestjs/common';
import * as request from 'supertest';
import { AppModule } from '../src/app.module';
import { PrismaService } from '../src/prisma/prisma.service';

describe('Listings API (e2e)', () => {
  let app: INestApplication;
  let prismaService: PrismaService;

  beforeAll(async () => {
    const moduleFixture: TestingModule = await Test.createTestingModule({
      imports: [AppModule],
    }).compile();

    app = moduleFixture.createNestApplication();
    prismaService = moduleFixture.get<PrismaService>(PrismaService);

    await app.init();
  });

  afterAll(async () => {
    await prismaService.$disconnect();
    await app.close();
  });

  it('GET /listings → should return array', async () => {
    const res = await request(app.getHttpServer()).get('/listings').expect(200);

    expect(Array.isArray(res.body)).toBe(true);
  });

  it('GET /listings?suburb=lalitpur → should filter correctly', async () => {
    const res = await request(app.getHttpServer())
      .get('/listings?suburb=lalitpur')
      .expect(200);

    expect(Array.isArray(res.body)).toBe(true);

    if (res.body.length > 0) {
      expect(res.body[0].suburb.toLowerCase()).toContain('lalitpur');
    }
  });

  it('should NOT return internalNotes for normal user', async () => {
    const res = await request(app.getHttpServer()).get('/listings').expect(200);

    if (res.body.length > 0) {
      expect(res.body[0].internalNotes).toBeUndefined();
    }
  });

  it('should return internalNotes for admin', async () => {
    const res = await request(app.getHttpServer())
      .get('/listings?isAdmin=true')
      .expect(200);

    if (res.body.length > 0) {
      expect(res.body[0]).toHaveProperty('internalNotes');
    }
  });

  it('GET /listings/:id → should return a listing', async () => {
    const all = await request(app.getHttpServer()).get('/listings');
    const id = all.body[0]?.id;

    if (!id) return;

    const res = await request(app.getHttpServer())
      .get(`/listings/${id}`)
      .expect(200);

    expect(res.body.id).toBe(id);
  });
});
