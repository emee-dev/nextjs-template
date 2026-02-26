import { NextConfig } from "next";

const nextConfig: NextConfig = {
	transpilePackages: ["geist"],
	images: {
		remotePatterns: [],
		unoptimized: true,
	},
	async redirects() {
		return [
			{
				source: "/confirm-auth",
				destination: "/",
				permanent: true,
			},
		];
	},
};

export default nextConfig;
