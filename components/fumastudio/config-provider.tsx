"use client";

import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { createContext, type ReactNode, useContext } from "react";

const queryClient = new QueryClient();

export type Socials = {
	href: string;
	label: string;
	iconUrl: string;
};

export interface CopyPageDropdown {
	id: string;
	label: string;
	description: string;
	url?: string;
	icon?: React.ReactNode;
}

type CopyPageOptions = {
	enabled: boolean;
	enableDropdown?: boolean;
	dropdown?: CopyPageDropdown[];
};

export type Settings = {
	enableTryItButton?: boolean;
	poweredBy?: ReactNode | null;
	socials?: Socials[];
	copyPage?: CopyPageOptions;
};

const ConfigContext = createContext<Settings | null>(null);

const defaultConfig: Settings = {
	enableTryItButton: false,
	poweredBy: null,
	socials: [],
	copyPage: {
		enabled: true,
		enableDropdown: true,
		dropdown: [],
	},
};

export function ConfigProvider(props: {
	children: ReactNode;
	template: Settings | null;
}) {
	return (
		<ConfigContext.Provider
			value={props.template ? props.template : defaultConfig}>
			{props.children}
		</ConfigContext.Provider>
	);
}

export const useConfig = () => {
	const ctx = useContext(ConfigContext);
	if (!ctx)
		throw new Error(
			"useSettings must be used inside <SettingsProvider />",
		);
	return ctx;
};

export function TanstackProvider(props: { children: React.ReactNode }) {
	return (
		<QueryClientProvider client={queryClient}>
			{props.children}
		</QueryClientProvider>
	);
}
