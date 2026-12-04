# Update next.config.mjs to configure webpack for leaflet
$content = @"
/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  images: { unoptimized: true },
  output: 'export',
  trailingSlash: true,
  webpack: (config) => {
    config.resolve.fallback = {
      ...config.resolve.fallback,
      fs: false,
      net: false,
      tls: false,
    };
    return config;
  },
};

export default nextConfig;
"@

$path = 'C:\Users\kevin\Desktop\Riderguard\next.config.mjs'
$content | Set-Content -Path $path -Force
Write-Output 'File updated successfully'
Get-Content $path -Raw | Write-Output