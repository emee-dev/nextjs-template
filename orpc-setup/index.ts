import { RouterClient } from "@orpc/server";
import { docsSearch } from "./routes/docs";

export const router = {
	docsSearch,
};

export type Router = RouterClient<typeof router>;
