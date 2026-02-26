import { router } from "@/orpc-setup/index";
import { createRouterClient } from "@orpc/server";
import "server-only";

globalThis.$client = createRouterClient(router);
