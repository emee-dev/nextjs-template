import { ConfigProvider } from "@/components/fumastudio/config-provider";
import { PageTree } from "@/components/fumastudio/page-tree";
import { SearchDialog } from "@/components/fumastudio/search-dialog";
import { ThemeSelector } from "@/components/fumastudio/theme-selector";
import { Separator } from "@/components/ui/separator";
import {
	SidebarInset,
	SidebarProvider,
	SidebarTrigger,
} from "@/components/ui/sidebar";
import { source } from "@/lib/source";
import { useMDXComponents } from "@/mdx-components";
import { config } from "@/source.config";
import { notFound } from "next/navigation";

type PageParams = { slug: string[] };

type PageProps = {
	params: Promise<PageParams>;
};

export default async function Page(props: PageProps) {
	const params = await props.params;
	const request = source.request(params.slug);

	if (!request) {
		return notFound();
	}

	const pageTree = source.getPageTree();

	const schemes = await source.getSchemes(params.slug);

	const MDX = await source.getPage(params.slug, {
		schemes,
		components: useMDXComponents(),
	});

	if (!MDX) {
		return notFound();
	}

	return (
		<SidebarProvider>
			<PageTree tree={pageTree} />

			<SidebarInset>
				<div className="flex items-center h-14 gap-2 px-4 border-b shrink-0">
					<div className="flex items-center">
						<SidebarTrigger className="ml-1.5" />
						<Separator
							orientation="vertical"
							className="mr-2 data-[orientation=vertical]:h-4"
						/>
					</div>

					<div className="flex items-center ml-auto">
						<SearchDialog />
						<ThemeSelector />
					</div>
				</div>

				<ConfigProvider config={config}>
					<div className="flex flex-col flex-1 gap-4 pt-24 mx-auto w-full max-w-[70rem] px-6 sm:px-16 md:max-w-[60rem] md:px-24">
						{MDX}
					</div>
				</ConfigProvider>
			</SidebarInset>
		</SidebarProvider>
	);
}

export async function generateStaticParams() {
	return source.generateParams();
}

export async function generateMetadata(props: PageProps) {
	const params = await props.params;
	const entry = await source.getFrontmatter(params.slug);

	return entry;
}
