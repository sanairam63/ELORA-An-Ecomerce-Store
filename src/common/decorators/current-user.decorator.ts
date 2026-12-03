import { createParamDecorator, ExecutionContext } from '@nestjs/common';

export interface AuthUser { id: string; token: string; exp: number }

// Usage: someMethod(@CurrentUser() user: AuthUser)
export const CurrentUser = createParamDecorator((_data: unknown, ctx: ExecutionContext): AuthUser => {
  return ctx.switchToHttp().getRequest().user;
});
