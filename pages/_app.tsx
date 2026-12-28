import { GlobeProvider } from "../components/contexts/GlobeContext";
import Layout from "../components/layout";
import "../styles/globals.css";
import type { AppProps } from "next/app";

export default function App({ Component, pageProps }: AppProps) {
  return (
    <GlobeProvider>
      <Layout>
        <Component {...pageProps} />
      </Layout>
    </GlobeProvider>
  );
}
