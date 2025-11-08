import { HttpInterceptorFn } from '@angular/common/http';

export const authInterceptor: HttpInterceptorFn = (req, next) => {
  const token = localStorage.getItem('JWT_TOKEN');
  let clone = req;
  if (token) clone = req.clone({ setHeaders: { Authorization: `Bearer ${token}` } });
  return next(clone);
};
