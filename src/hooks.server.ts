import type { Handle } from '@sveltejs/kit/hooks'

export const handle: Handle = async ({ event, resolve }) => {
	const response = await resolve(event)

	response.headers.set(
		'Link',
		'</fonts/barbier-regular-webfont.woff2>; rel="preload"; as="font"; type="font/woff2"; crossorigin="anonymous"'
	)
	response.headers.set('Cache-Control', 's-maxage=1, stale-while-revalidate')

	return response
}
