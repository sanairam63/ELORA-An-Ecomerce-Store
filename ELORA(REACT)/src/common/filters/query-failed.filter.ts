import { ArgumentsHost, Catch, ExceptionFilter } from '@nestjs/common';
import { QueryFailedError } from 'typeorm';

// Converts raw PostgreSQL errors into clean HTTP responses
@Catch(QueryFailedError)
export class QueryFailedFilter implements ExceptionFilter {
  catch(exception: QueryFailedError, host: ArgumentsHost) {
    const res = host.switchToHttp().getResponse();
    const code = (exception as any).code;
    let status = 500;
    let message = 'Database error';
    if (code === '23505') { status = 409; message = 'Duplicate value: already exists'; }
    else if (code === '22P02') { status = 400; message = 'Invalid id format'; }
    else if (code === '23503') { status = 400; message = 'Related record not found'; }
    else console.error(exception);
    res.status(status).json({ statusCode: status, message, error: status === 500 ? 'Internal Server Error' : 'Bad Request' });
  }
}
