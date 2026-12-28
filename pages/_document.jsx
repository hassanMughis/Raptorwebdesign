import { Html, Head, Main, NextScript } from "next/document";
export default function Document() {
  return (
    <Html lang="en-US">
      <Head>
        <meta name="robots" content="noindex,nofollow" />
        <meta
          httpEquiv="Content-Security-Policy"
          content="form-action 'none'"
        />
        <link rel="icon" href="/assets/images/2026/07/favicon.ico" />
        <link rel="stylesheet" href="/assets/styles/home.css" />
        <script src="/assets/preview.js" />
      </Head>
      <body className="home wp-singular page-template-default page page-id-510 wp-custom-logo wp-theme-digitalsilk no-banner">
        <Main />
        <NextScript />
      </body>
    </Html>
  );
}
