import { createFileRoute } from "@tanstack/react-router";
import Image from "@/components/image/Image";
import { DOMAIN_URL } from "@/constants/api.constants";

const description =
	"Dedication to Elaine Kent, website founder and primary author.";
const canonicalUrl = `${DOMAIN_URL}dedication`;

export const Route = createFileRoute("/dedication/")({
	component: RouteComponent,
	head: () => ({
		meta: [
			{ title: "Dedication - Obscure Hollywood" },
			{ name: "description", content: description },
			// Open Graph
			{ property: "og:site_name", content: "Obscure Hollywood" },
			{ property: "og:type", content: "article" },
			{ property: "og:title", content: "Dedication" },
			{
				property: "og:description",
				content: description,
			},
			{
				property: "og:url",
				content: canonicalUrl,
			},
		],
		links: [
			{
				rel: "canonical",
				href: canonicalUrl,
			},
		],
	}),
});

function RouteComponent() {
	return (
		<div className="page-margins bg-content">
			<div className="my-4 px-6 sm:px-12">
				<div className="flex flex-col gap-8 sm:gap-12">
					<header className="flex flex-col gap-2">
						<h1 className="text-3xl md:text-4xl">Dedication</h1>
					</header>
					<Image
						altText="Elaine M. Kent, 1943-2006"
						slug="elaine-kent"
						fetchPriority="high"
						lazyLoading="eager"
						containerStyles="border lg:w-3/4 xl:w-200"
						sizes="(max-width: 1024px) 100vw, (max-width: 1170px) 75vw, 800px"
					/>
					<section className="flex flex-col gap-4">
						<h2 className="text-xl">Elaine Kent, 1943-2026</h2>
						<p className="font-light lg:text-[17px] lg:w-3/4">
							This website is lovingly dedicated to the memory of its founder
							and chief contributor, Elaine M. Kent.
						</p>
						<p>"She was a Force of Nature."</p>
						<p className="font-light lg:text-[17px] lg:w-3/4">
							We hope to continue providing new articles and updates in her
							absence for many years to come.
						</p>
					</section>
				</div>
			</div>
		</div>
	);
}
