"use client";
import { useContext, useState } from "react";
import { WalletContext } from "../context/WalletContext";

const WalletConnector = () => {
  const wallet = useContext(WalletContext);
  const [recipient, setRecipient] = useState("");
  const [amount, setAmount] = useState("");

  if (!wallet) return <>hihihihih</>;
  return (
    <div
      style={{ padding: "1rem", border: "1px solid #ccc", borderRadius: "8px" }}
    >
      <h2>Connect Wallet</h2>
      {/* Phantom */}
      <button onClick={wallet.connectSolana}>Connect Phantom (Solana) </button>
      {wallet.solanaPublicKey && (
        <p>Phantom: {wallet.solanaPublicKey.toString()}</p>
      )}

      {/* MetaMask */}
      <button onClick={wallet.connectEthereum}>
        Connect MetaMask (Ethereum){" "}
      </button>
      {wallet.ethereumAddress && <p>MetaMask: {wallet.ethereumAddress}</p>}

      <hr />

      {/* Transfer */}
      <h3>Send Tokens</h3>
      <input
        placeholder="Recipient address"
        value={recipient}
        onChange={(e) => setRecipient(e.target.value)}
      />
      <input
        placeholder="Amount"
        value={amount}
        onChange={(e) => setAmount(e.target.value)}
      />
      <button onClick={() => wallet.sendSolana(recipient, Number(amount))}>
        Send SOL
      </button>
      <button onClick={() => wallet.sendEthereum(recipient, amount)}>
        Send ETH
      </button>
    </div>
  );
};

export default WalletConnector;
