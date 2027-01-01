import { NextRequest, NextResponse } from 'next/server';
import { rewritePath } from 'fumadocs-core/negotiation';
import { docsContentRoute, docsRoute } from '@/lib/shared';

const { rewrite: rewriteSuffix } = rewritePath(
  `${docsRoute}{/*path}.md`,
  `${docsContentRoute}{/*path}/content.md`,
);

// The text version has its own address. A page address always answers with the
// page, whatever the request accepts, so a cache can never hand one for the other.
export default function proxy(request: NextRequest) {
  const result = rewriteSuffix(request.nextUrl.pathname);
  if (result) {
    return NextResponse.rewrite(new URL(result, request.nextUrl));
  }

  return NextResponse.next();
}

// Only the docs pages have a markdown twin. Nothing else passes through here.
export const config = { matcher: ['/docs/:path*', '/docs.md'] };
