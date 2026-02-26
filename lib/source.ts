import { httpCodes } from "@/lib/http-codes";
import { loader, snippet, toBrunoDocs } from "@trythis/nextjs";
import { join } from "node:path";

const cwd = process.cwd();
const docsDir = join(cwd, "collections");

export const source = loader({
	baseURL: "/api-reference",
	source: await toBrunoDocs({ cwd: docsDir }),
	languages: [
		snippet.curl({ target: "shell", syntax: "bash", label: "cURL" }),
		snippet.axios({ target: "node", syntax: "typescript" }),
		snippet.fetch({ target: "node", syntax: "typescript" }),
	],
	variables: {
		envVariables: {
			server: "https://localhost:3000",
			server2: "https://localhost:3000",
		},
	},
	httpCodes,
	defaultSlug: "/",
});

// console.log((await source.getPage([]))?.data.body) <- resolves to MDX
// console.log((await source.getPageTree()))