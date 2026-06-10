import { HttpInterceptorFn } from '@angular/common/http';
import { catchError, throwError } from 'rxjs';

export const globalErrorInterceptor: HttpInterceptorFn =
  (req, next) => {
    return next(req).pipe(
      catchError(error => {
        console.error(error);
        return throwError(() => error);
      })
    );
  };
