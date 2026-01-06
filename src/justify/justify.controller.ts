import { Controller, Post, Body, UseGuards, Header } from '@nestjs/common';
import { JustifyService } from './justify.service';
import { RateLimitGuard } from './guards/rate-limit.guard';
import { ApiBearerAuth, ApiTags, ApiConsumes } from '@nestjs/swagger';

@ApiTags('Justify')
@ApiBearerAuth('access-token')
@Controller('api')
export class JustifyController {
  constructor(private readonly justifyService: JustifyService) {}

  @Post('justify')
  @UseGuards(RateLimitGuard)
  @ApiConsumes('text/plain')
  @Header('Content-Type', 'text/plain')
  justify(@Body() text: string): string {
    if (typeof text !== 'string') {
      return 'Erreur: Le body doit être du texte brut (text/plain).';
    }
    return this.justifyService.justifyText(text);
  }
}
