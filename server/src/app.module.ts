import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { AuthModule } from './modules/auth/auth.module';
import { UsersModule } from './modules/users/users.module';
import { DiscoverModule } from './modules/discover/discover.module';
import { ChatModule } from './modules/chat/chat.module';
import { PostsModule } from './modules/posts/posts.module';

@Module({
  imports: [AuthModule, UsersModule, DiscoverModule, ChatModule, PostsModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
