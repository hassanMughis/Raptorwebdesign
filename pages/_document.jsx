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
        <link rel="icon" href="/assets/brand/icon.svg" />
        <link rel="stylesheet" href="/assets/styles/home.css" />
        <link rel="stylesheet" href="/assets/styles/layout.css" />
        <script src="/assets/preview.js" />
      </Head>
      <body className="home wp-singular page-template-default page page-id-510 wp-custom-logo no-banner">
        <Main />
        <NextScript />
      </body>
    </Html>
  );
}
