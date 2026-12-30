type GetSiteJsonLdParams = {
	url: string
	pageUrl: string
	name: string
	description: string
	jobTitle: string
	image: string
	sameAs: string[]
	locale: string
	dateModified: string
}

export const getSiteJsonLd = ({
	url,
	pageUrl,
	name,
	description,
	jobTitle,
	image,
	sameAs,
	locale,
	dateModified,
}: Readonly<GetSiteJsonLdParams>) => {
	const personId = `${url}/#person`
	const websiteId = `${url}/#website`
	const profileId = `${pageUrl}/#profile`

	const jsonLd = {
		'@context': 'https://schema.org',
		'@graph': [
			{
				'@type': 'ProfilePage',
				'@id': profileId,
				url: pageUrl,
				name,
				description,
				inLanguage: locale,
				dateModified,
				mainEntity: { '@id': personId },
				isPartOf: { '@id': websiteId },
			},
			{
				'@type': 'WebSite',
				'@id': websiteId,
				url,
				name,
				description,
				inLanguage: locale,
				publisher: { '@id': personId },
			},
			{
				'@type': 'Person',
				'@id': personId,
				name,
				birthDate: '1996-03-03',
				image,
				url,
				description,
				sameAs,
				jobTitle,
				worksFor: {
					'@type': 'Organization',
					name: 'SysMap',
					url: 'https://www.sysmap.com.br',
					sameAs: 'https://www.linkedin.com/company/sysmap-solutions',
				},
				address: {
					'@type': 'PostalAddress',
					addressLocality: 'Timbó',
					addressRegion: 'Santa Catarina',
					addressCountry: 'BR',
				},
				knowsAbout: [
					'Front-end Development',
					'Micro-frontends',
					'React',
					'Next.js',
					'TypeScript',
					'Node.js',
					'JavaScript',
					'PHP',
					'Laravel',
					'Web Development',
					'UI/UX Design',
					'Responsive Design',
					'Web Performance',
					'Accessibility',
				],
				knowsLanguage: ['pt-BR', 'en'],
				alumniOf: {
					'@type': 'Organization',
					name: 'Uniasselvi',
					url: 'https://portal.uniasselvi.com.br/',
				},
				hasOccupation: {
					'@type': 'Occupation',
					name: jobTitle,
					occupationLocation: {
						'@type': 'City',
						name: 'Timbó',
						addressRegion: 'Santa Catarina',
						addressCountry: 'BR',
					},
				},
			},
		],
	}

	return jsonLd
}
