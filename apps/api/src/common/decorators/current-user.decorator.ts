import { createParamDecorator, ExecutionContext } from '@nestjs/common';
import { PublicUser } from '@ttms/shared';

export const CurrentUser = createParamDecorator(
  (_data: unknown, ctx: ExecutionContext): PublicUser => {
    const req = ctx.switchToHttp().getRequest<{ user: PublicUser }>();
    return req.user;
  },
);
