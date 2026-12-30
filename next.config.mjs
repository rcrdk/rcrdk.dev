import createNextIntlPlugin from 'next-intl/plugin'

const withNextIntl = createNextIntlPlugin('./src/i18n/request.ts')

// React needs `eval` for its debugging tools, only in development
const SCRIPT_SOURCES =
	process.env.NODE_ENV === 'development' ? "'self' 'unsafe-inline' 'unsafe-eval'" : "'self' 'unsafe-inline'"

/** @type {import('next').NextConfig} */
const nextConfig = {
	reactCompiler: true,
	experimental: {
		// The persisted Turbopack cache kept serving old CSS after globals.css changed, locally and on Vercel.
		turbopackFileSystemCacheForBuild: false,
	},
	images: {
		qualities: [100, 75],
		remotePatterns: [
			{
				protocol: 'https',
				hostname: 'lastfm.freetls.fastly.net',
				port: '',
				pathname: '/**',
			},
			{
				protocol: 'https',
				hostname: 'lastfm-img.freetls.fastly.net',
				port: '',
				pathname: '/**',
			},
			{
				protocol: 'https',
				hostname: 'github.com',
				port: '',
				pathname: '/**',
			},
		],
	},
	async rewrites() {
		return [
			{
				source: '/stats/script.js',
				destination: 'https://cloud.umami.is/script.js',
			},
		]
	},
	async headers() {
		return [
			{
				source: '/(.*)',
				headers: [
					{
						key: 'X-Content-Type-Options',
						value: 'nosniff',
					},
					{
						key: 'X-Frame-Options',
						value: 'DENY',
					},
					{
						key: 'Referrer-Policy',
						value: 'strict-origin-when-cross-origin',
					},
					{
						key: 'X-DNS-Prefetch-Control',
						value: 'on',
					},
					{
						key: 'X-XSS-Protection',
						value: '1; mode=block',
					},
					{
						key: 'Content-Security-Policy',
						value: `default-src 'self'; script-src ${SCRIPT_SOURCES}; style-src 'self' 'unsafe-inline'; img-src 'self' data: https:; font-src 'self' data:; connect-src 'self'; frame-ancestors 'none';`,
					},
				],
			},
		]
	},
}

export default withNextIntl(nextConfig)
