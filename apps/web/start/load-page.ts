import { notFound } from "@tanstack/react-router";
import { createServerFn } from "@tanstack/react-start";
import { renderServerComponent } from "@tanstack/react-start/rsc";
import { getRequest, setResponseStatus } from "@tanstack/react-start/server";
import { z } from "zod";
import { loadPage } from "./pages.server";
import { requestSite } from "./request";

export const getPage = createServerFn()
  .validator(z.object({ pathname: z.string(), search: z.string() }))
  .handler(async ({ data }) => {
    const site = requestSite(getRequest());
    if (!site) throw notFound();
    const { content, ...page } = await loadPage(
      site,
      data.pathname,
      data.search,
    );
    if (page.missing && !getRequest().headers.has("x-tsr-serverFn"))
      setResponseStatus(404);
    return { ...page, content: await renderServerComponent(content) };
  });
