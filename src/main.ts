// main.ts (NestJS + Express + Scalar UI)
import { NestFactory, Reflector } from '@nestjs/core';
import { AppModule } from './app.module';
import { ClassSerializerInterceptor, ValidationPipe } from '@nestjs/common';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';
import { apiReference } from '@scalar/nestjs-api-reference';
import type { Request, Response } from 'express';
import {
  FastifyAdapter,
  NestFastifyApplication,
} from '@nestjs/platform-fastify';

async function bootstrap() {
  const app = await NestFactory.create<NestFastifyApplication>(
    AppModule,
    new FastifyAdapter(),
  );

  // Global Pipes & Interceptors
  app.useGlobalPipes(
    new ValidationPipe({
      transform: true,
      whitelist: true,
      transformOptions: {
        enableImplicitConversion: true, // 👈 Wichtig
      },
    }),
  );
  app.useGlobalInterceptors(new ClassSerializerInterceptor(app.get(Reflector)));

  // OpenAPI-Dokument erzeugen (ohne Swagger-UI zu mounten)
  const config = new DocumentBuilder()
    .setTitle('API Documentation')
    .setDescription('The API description')
    .setVersion('1.0')
    .addBearerAuth({ type: 'http', scheme: 'bearer', bearerFormat: 'JWT' })
    .build();
  const document = SwaggerModule.createDocument(app, config);

  // Roh-Spec unter /openapi.json ausliefern (Fastify-Route)
  app
    .getHttpAdapter()
    .getInstance()
    .route({
      method: 'GET',
      url: '/openapi.json',
      handler: async (_request: any, reply: any) => {
        reply.send(document);
      },
    });

  // Scalar-UI unter /docs einhängen (Express – kein withFastify nötig)
  app.use(
    '/docs',
    apiReference({
      withFastify: true,
      url: '/openapi.json',
      theme: 'default', // 'default' | 'moon' | 'purple' | 'solarized' | 'alternate'
    }),
  );

  await app.listen(
    process.env.PORT ? Number(process.env.PORT) : 3001,
    '0.0.0.0',
  );
}
bootstrap();
