import { Controller, Post, Body } from '@nestjs/common';
import { AuthService } from './auth.service';
import { ApiTags, ApiOperation, ApiProperty } from '@nestjs/swagger';

class TokenRequestDto {
  @ApiProperty({ example: 'foo@bar.com' })
  email: string;
}

@ApiTags('auth')
@Controller('api')
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @Post('token')
  @ApiOperation({ summary: "Générer un token unique pour l'accès à l'API" })
  getToken(@Body() body: TokenRequestDto) {
    const token = this.authService.generateToken(body.email);
    return { token };
  }
}
