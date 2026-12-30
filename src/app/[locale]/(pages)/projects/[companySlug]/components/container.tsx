import { PageContact } from '@/app/[locale]/(pages)/components/contact'
import { CompanyProjectsHero } from '@/app/[locale]/(pages)/projects/[companySlug]/components/hero'
import { CompanyProjectsList } from '@/app/[locale]/(pages)/projects/[companySlug]/components/projects-list'
import { Container } from '@/components/ui/container'
import type { HistoryProject } from '@/types/history'

interface CompanyProjectsContainerProps {
	companySlug: string
	projects: HistoryProject[]
}

export function CompanyProjectsContainer({ companySlug, projects }: Readonly<CompanyProjectsContainerProps>) {
	return (
		<Container sideSpacing="pageContent">
			<CompanyProjectsHero companySlug={companySlug} />
			<CompanyProjectsList projects={projects} />
			<PageContact />
		</Container>
	)
}
