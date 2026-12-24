import { type RefinementCtx } from "zod";
import {
  blogPostFrontmatterSchema,
  blogPostMetadataSchema,
  docsPageFrontmatterSchema,
  docsPageMetadataSchema,
  type BlogPostMetadata,
  type DocsPageMetadata,
} from "./lib/content-model.ts";
import {
  validateBlogPostEntry,
  validateDocsPageEntry,
  validateInvestmentNoteEntry,
  type ContentEntry,
} from "./lib/content-validation.ts";
import { investmentNoteMetadataSchema, type InvestmentNoteMetadata } from "./lib/invest/content.ts";
import { parseBlogContentPath, parseDocsContentPath } from "./lib/tech/content-path.ts";

function collectionPath(path: string, collectionRoot: string): string {
  const normalized = path.replaceAll("\\", "/");
  return normalized.split(`/content/${collectionRoot}/`).at(-1) ?? normalized;
}

function addValidationIssue(context: RefinementCtx, validate: () => void) {
  try {
    validate();
  } catch (error) {
    context.addIssue({
      code: "custom",
      message: error instanceof Error ? error.message : String(error),
    });
  }
}

export function blogSchema({ path, source }: { path: string; source: string }) {
  const relativePath = collectionPath(path, "tech/blog");
  const identity = parseBlogContentPath(relativePath);
  return blogPostFrontmatterSchema
    .transform((frontmatter) => ({ ...frontmatter, ...identity }))
    .pipe(blogPostMetadataSchema)
    .superRefine((metadata, context) => {
      const entry: ContentEntry<BlogPostMetadata> = {
        metadata,
        body: source,
        relativePath,
      };
      addValidationIssue(context, () => validateBlogPostEntry(entry));
    });
}

export function docsSchema({ path, source }: { path: string; source: string }) {
  const relativePath = collectionPath(path, "tech/docs");
  return docsPageFrontmatterSchema
    .transform(({ overview, ...frontmatter }) => ({
      ...frontmatter,
      ...parseDocsContentPath(relativePath, overview),
    }))
    .pipe(docsPageMetadataSchema)
    .superRefine((metadata, context) => {
      const entry: ContentEntry<DocsPageMetadata> = {
        metadata,
        body: source,
        relativePath,
      };
      addValidationIssue(context, () => validateDocsPageEntry(entry));
    });
}

export function investmentSchema({ path, source }: { path: string; source: string }) {
  return investmentNoteMetadataSchema.superRefine((metadata, context) => {
    const entry: ContentEntry<InvestmentNoteMetadata> = {
      metadata,
      body: source,
      relativePath: collectionPath(path, "invest"),
    };
    addValidationIssue(context, () => validateInvestmentNoteEntry(entry));
  });
}
