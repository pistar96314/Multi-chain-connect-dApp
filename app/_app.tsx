import { AppProps } from "next/app";
import { WalletProvider } from "../context/WalletContext";

export default function MyApp({ Component, pageProps }: AppProps) {
  return (
    <WalletProvider>
      <Component {...pageProps} />
    </WalletProvider>
  );
}
