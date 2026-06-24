import Head from 'next/head'
import Chat from '../components/Chat'

export default function Home() {
  return (
    <>
      <Head>
        <title>WhatsApp Clone (Next.js)</title>
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </Head>
      <Chat />
    </>
  )
}
