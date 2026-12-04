import { enhancedImages } from '@sveltejs/enhanced-img'
import adapter from '@sveltejs/adapter-vercel'
import { sveltekit } from '@sveltejs/kit/vite'
import { vanillaExtractPlugin } from '@vanilla-extract/vite-plugin'
import { defineConfig } from 'vite'

export default defineConfig({
	plugins: [
		enhancedImages(),
		sveltekit({
			adapter: adapter()
		}),
		vanillaExtractPlugin()
	]
})
