import { defineMiddleware } from 'astro:middleware';

export const onRequest = defineMiddleware((context, next) => {
  const { pathname, search } = context.url;

  if (
    pathname.startsWith('/keystatic/') &&
    pathname.length > '/keystatic/'.length &&
    pathname.endsWith('/')
  ) {
    return context.redirect(`${pathname.replace(/\/+$/, '')}${search}`, 308);
  }

  return next();
});
