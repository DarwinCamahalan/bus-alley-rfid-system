import { Html, Head, Main, NextScript } from 'next/document'

export default function Document() {
  return (
    <Html lang="en">
      <Head>
        {/* Vector first, .ico so the browser's automatic /favicon.ico request is not a 404 */}
        <link rel="icon" href="/favicon.ico" sizes="48x48" />
        <link rel="icon" href="/favicon.svg" type="image/svg+xml" sizes="any" />
        <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
        <meta name="theme-color" content="#262828" />
      </Head>
      <body>
        <Main />
        <NextScript />
      </body>
    </Html>
  )
}
