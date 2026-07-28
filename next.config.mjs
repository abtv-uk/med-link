// Repo name, used as the basePath when deployed to GitHub Pages
// (https://<user>.github.io/med-link/). Left empty for local dev.
const repoName = "med-link"
const isGithubPages = process.env.GITHUB_PAGES === "true"
const basePath = isGithubPages ? `/${repoName}` : ""

/** @type {import('next').NextConfig} */
const nextConfig = {
  eslint: {
    ignoreDuringBuilds: true,
  },
  typescript: {
    ignoreBuildErrors: true,
  },
  images: {
    unoptimized: true,
  },
  output: "export",
  trailingSlash: true,
  basePath,
  assetPrefix: isGithubPages ? `/${repoName}/` : "",
  env: {
    // Exposed to client code so links/QR codes can be built relative to
    // wherever the app is actually hosted (e.g. under /med-link on GH Pages).
    NEXT_PUBLIC_BASE_PATH: basePath,
  },
}

export default nextConfig
