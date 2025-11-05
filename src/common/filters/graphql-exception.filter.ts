import { BadRequestException, Catch, HttpException } from '@nestjs/common';
import { GqlExceptionFilter } from '@nestjs/graphql';
import { GraphQLError } from 'graphql';

@Catch()
export class GraphQlExceptionsFilter implements GqlExceptionFilter {
  catch(exception: unknown) {
    const isGqlErr = exception instanceof GraphQLError;
    const isHttpErr = exception instanceof HttpException;
    const isBadRequestErr = exception instanceof BadRequestException;

    switch (true) {
      case isGqlErr:
        return exception;

      case isBadRequestErr: {
        const response = exception.getResponse();
        const status = exception.getStatus();
        const message = response as { message: string };

        return this.gqlNewError({
          details: response ?? undefined,
          code: this.getErrorCode(status),
          message: message.message,
          status,
        });
      }

      case isHttpErr: {
        const status = exception.getStatus();
        const response = exception.getResponse();

        return this.gqlNewError({
          details: response ?? undefined,
          code: this.getErrorCode(status),
          message: exception.message,
          status,
        });
      }

      default:
        return this.gqlNewError({
          message: 'Error interno del servidor',
          code: 'INTERNAL_SERVER_ERROR',
          status: 500,
        });
    }
  }

  private gqlNewError({
    message,
    details,
    status,
    code,
  }: {
    details?: object | string;
    message: string;
    status: number;
    code: string;
  }) {
    return new GraphQLError(message, {
      extensions: {
        http: { status },
        details,
        code,
      },
    });
  }

  private getErrorCode(status: number): string {
    const codes: Record<number, string> = {
      400: 'BAD_REQUEST',
      401: 'UNAUTHORIZED',
      403: 'FORBIDDEN',
      404: 'NOT_FOUND',
      409: 'CONFLICT',
      500: 'INTERNAL_SERVER_ERROR',
    };

    return codes[status] || 'UNKNOWN_ERROR';
  }
}
