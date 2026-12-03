import { CanActivate, ExecutionContext, Injectable, UnauthorizedException } from '@nestjs/common';
import { AuthService } from '../../auth/auth.service';

// Put @UseGuards(JwtAuthGuard) on any controller/route that needs login
@Injectable()
export class JwtAuthGuard implements CanActivate {
  constructor(private readonly authService: AuthService) {}

  async canActivate(context: ExecutionContext): Promise<boolean> {
    const req = context.switchToHttp().getRequest();
    const header: string = req.headers['authorization'] || '';
    if (!header.startsWith('Bearer ')) throw new UnauthorizedException('Not authenticated');

    const token = header.split(' ')[1];
    const payload = await this.authService.verifyToken(token);
    req.user = { id: payload.id, token, exp: payload.exp };
    return true;
  }
}
