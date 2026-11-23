type RouteParams<Path extends string> =
  Path extends `${infer Segment}/${infer Rest}`
    ? RouteParams<Segment> & RouteParams<Rest>
    : Path extends `[[...${infer Key}]]`
      ? { [Param in Key]?: string[] }
      : Path extends `[...${infer Key}]`
        ? { [Param in Key]: string[] }
        : Path extends `[${infer Key}]`
          ? { [Param in Key]: string }
          : object;

export type SearchParams = Record<string, string | string[] | undefined>;
export type PageProps<Path extends string> = {
  params: Promise<RouteParams<Path>>;
  searchParams: Promise<SearchParams>;
};
export type RouteContext<Path extends string> = Pick<PageProps<Path>, "params">;
