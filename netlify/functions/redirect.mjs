import { getStore } from '@netlify/blobs'

export default async (req, context) => {
  const { slug } = context.params

  const store = getStore({ name: 'urls', consistency: 'strong' })
  const url = await store.get(slug, { type: 'text' })

  if (!url) {
    return new Response('Not found', { status: 404 })
  }

  return new Response(null, {
    status: 302,
    headers: { Location: url },
  })
}

export const config = {
  path: '/:slug',
  preferStatic: true,
}
