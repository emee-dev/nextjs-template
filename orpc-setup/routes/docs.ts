import { source } from "@/lib/source";
import { os } from "@orpc/server";
import * as z from "zod";

const DocsSearchSchema = z.object({
	query: z.string().max(200),
	limit: z.number().int().default(5),
});

type Collections = {
	name: string;
	method: string;
	depth: number;
	slug: string;
	description: string;
};

export const docsSearch = os
	.input(DocsSearchSchema)
	.handler(async ({ input }) => {
		const items = await source.search(input.query);

		return items as Collections[];
	});
