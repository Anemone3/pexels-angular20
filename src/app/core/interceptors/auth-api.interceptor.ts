import { HttpHandlerFn, HttpRequest } from '@angular/common/http';
import { Apikey } from '@shared/utils/constants';

/* https://angular.dev/guide/http/interceptors */

export const tokenApiInterceptor = (req: HttpRequest<unknown>, next: HttpHandlerFn) => {
  const newReq = req.clone({
    headers: req.headers.append('Authorization', Apikey),
  });
  return next(newReq);
};
