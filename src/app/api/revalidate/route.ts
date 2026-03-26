import { revalidateTag } from 'next/cache'
import { type NextRequest, NextResponse } from 'next/server'

const TAG_MAP: Record<string, string[]> = {
  portfolio: ['portfolio'],
  service: ['services'],
  testimonial: ['testimonials'],
  pressItem: ['press'],
  siteSettings: ['settings'],
  luluNina: ['lulu'],
}

interface RevalidateBody {
  _type?: string
  secret?: string
}

export async function POST(request: NextRequest): Promise<NextResponse> {
  try {
    const body = (await request.json()) as RevalidateBody

    if (body.secret !== process.env.SANITY_REVALIDATE_SECRET) {
      return NextResponse.json({ message: 'Invalid secret' }, { status: 401 })
    }

    const type = body._type
    if (!type || !(type in TAG_MAP)) {
      return NextResponse.json({ message: 'Unknown type' }, { status: 400 })
    }

    const tags = TAG_MAP[type]!
    for (const tag of tags) {
      revalidateTag(tag, 'page')
    }

    return NextResponse.json({ revalidated: true, tags })
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : 'Unknown error'
    return NextResponse.json({ message }, { status: 500 })
  }
}
