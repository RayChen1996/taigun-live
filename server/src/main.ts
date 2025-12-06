import { NestFactory } from '@nestjs/core';
import { SwaggerModule, DocumentBuilder } from '@nestjs/swagger';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  // 設定 Swagger
  const config = new DocumentBuilder()
    .setTitle('Taigun API')
    .setDescription('Taigun 社交直播平台 API 文件')
    .setVersion('1.0.0')
    .addTag('認證', '用戶認證相關的 API')
    .addTag('用戶', '用戶個人資料和設定相關的 API')
    .addTag('探索', '發現新內容的 API')
    .addTag('聊天', '即時通訊相關的 API')
    .addTag('貼文', '用戶發佈內容相關的 API')
    .addBearerAuth(
      {
        type: 'http',
        scheme: 'bearer',
        bearerFormat: 'JWT',
      },
      'access-token',
    )
    .build();

  const document = SwaggerModule.createDocument(app, config);
  SwaggerModule.setup('api', app, document);

  // 啟用 CORS
  app.enableCors();

  await app.listen(process.env.PORT ?? 3000, () => {
    console.log(
      `Server running on http://localhost:${process.env.PORT ?? 3000}`,
    );
    console.log(
      `Swagger API docs available at http://localhost:${process.env.PORT ?? 3000}/api`,
    );
  });
}
bootstrap();
