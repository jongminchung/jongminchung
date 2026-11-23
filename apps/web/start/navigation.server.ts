import { notFound as routerNotFound, redirect } from "@tanstack/react-router";

export function notFound(): never {
  throw routerNotFound();
}

export function permanentRedirect(href: string): never {
  throw redirect({ href, statusCode: 308 });
}
