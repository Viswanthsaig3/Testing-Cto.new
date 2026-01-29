import { Module } from '@nestjs/common';
import { BrainstormService } from './brainstorm.service';
import { BrainstormController } from './brainstorm.controller';
import { RadarModule } from '../radar/radar.module';

@Module({
  imports: [RadarModule],
  controllers: [BrainstormController],
  providers: [BrainstormService],
  exports: [BrainstormService],
})
export class BrainstormModule {}
