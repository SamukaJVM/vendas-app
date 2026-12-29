import { AppProps } from 'next/app'
import Head from 'next/head'
import 'bulma/css/bulma.css'

function MyApp({ Component, pageProps } : AppProps) {
  return (
    <>
      <Head>
        <link rel="icon" type="image/x-icon" href="/favicon.ico?v=2" />
      </Head>
      <Component {...pageProps} />
    </>
  )
}

export default MyApp
