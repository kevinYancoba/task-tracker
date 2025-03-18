import { Module } from '@nestjs/common';
import { UserModule } from './user/user.module';
import { TaskModule } from './task/task.module';
import { ProjectsModule } from './projects/projects.module';
import { AuthModule } from './auth/auth.module';
import { PrismaService } from './prisma.service';

@Module({
  imports: [UserModule, TaskModule, ProjectsModule, AuthModule],
  controllers: [],
  providers: [],
})
export class AppModule {}
