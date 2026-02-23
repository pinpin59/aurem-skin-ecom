import { Global, Module } from '@nestjs/common';
import { PrismaService } from './prisma.service';

@Global() // accessible dans toute l'app sans ré-importer
@Module({
  providers: [PrismaService],
  exports: [PrismaService],
})
export class PrismaModule {}
