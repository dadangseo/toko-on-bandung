import { defineMiddleware } from 'astro:middleware';

export const onRequest = defineMiddleware((context, next) => {
  const { pathname, search } = context.url;
  const isKeystaticPath = pathname === '/keystatic' || pathname.startsWith('/keystatic/');

  if (isKeystaticPath && !pathname.endsWith('/')) {
    return context.redirect(`${pathname}/${search}`, 308);
  }

  return next();
});
