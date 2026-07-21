import type { NextConfig } from "next";

const repo = "_dev_Oracle_SeniorPlatformSoftwareEngineer_338569";
const onGitHub = process.env.GITHUB_ACTIONS === "true";
const nextConfig: NextConfig = {
  output: "export",
  images: { unoptimized: true },
  trailingSlash: true,
  basePath: onGitHub ? `/${repo}` : "",
  assetPrefix: onGitHub ? `/${repo}/` : "",
};

export default nextConfig;
