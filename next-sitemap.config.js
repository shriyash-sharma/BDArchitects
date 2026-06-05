/** @type {import('next-sitemap').IConfig} */
module.exports = {
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL || "https://www.bdarchitects.example",
  generateRobotsTxt: true,
  outDir: "public",
  exclude: ["/404", "/500"],
};
