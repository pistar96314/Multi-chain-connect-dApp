"use client";
import React, { createContext, useState } from "react";
import {
  PublicKey,
  Connection,
  Transaction,
  SystemProgram,
} from "@solana/web3.js";
import { ethers } from "ethers";

export const WalletContext = createContext(null);

export const WalletProvider = ({ children }) => {
  const [solanaPublicKey, setSolanaPublicKey] = useState(null);
  const [ethereumAddress, setEthereumAddress] = useState(null);

  const connectSolana = async () => {
    try {
      if (window.solana && window.solana.isPhantom) {
        const resp = await window.solana.connect();
        setSolanaPublicKey(resp.publicKey);
        console.log("Connected to Phantom:", resp.publicKey.toString());
      } else {
        alert("Phantom wallet not found. Please install it.");
      }
    } catch (err) {
      console.error(err);
    }
  };

  const connectEthereum = async () => {
    try {
      if (window.ethereum) {
        const provider = new ethers.BrowserProvider(window.ethereum);
        await provider.send("eth_requestAccounts", []);
        const signer = await provider.getSigner();
        const address = await signer.getAddress();
        setEthereumAddress(address);
        console.log("Connected to MetaMask:", address);
      } else {
        alert("MetaMask not found. Please install it.");
      }
    } catch (err) {
      console.error(err);
    }
  };

  const sendSolana = async (to, amount) => {
    if (!solanaPublicKey) return alert("Connect Phantom first!");
    const connection = new Connection("https://api.mainnet-beta.solana.com");
    const transaction = new Transaction().add(
      SystemProgram.transfer({
        fromPubkey: solanaPublicKey,
        toPubkey: new PublicKey(to),
        lamports: amount * 1e9,
      })
    );
    const { signature } = await window.solana.signAndSendTransaction(
      transaction
    );
    await connection.confirmTransaction(signature);
    console.log("SOL sent:", signature);
  };

  const sendEthereum = async (to, amount) => {
    if (!ethereumAddress) return alert("Connect MetaMask first!");
    const provider = new ethers.BrowserProvider(window.ethereum);
    const signer = await provider.getSigner();
    const tx = await signer.sendTransaction({
      to,
      value: ethers.parseEther(amount),
    });
    await tx.wait();
    console.log("ETH sent:", tx.hash);
  };

  return (
    <WalletContext.Provider
      value={{
        solanaPublicKey,
        ethereumAddress,
        connectSolana,
        connectEthereum,
        sendSolana,
        sendEthereum,
      }}
    >
      {children}
    </WalletContext.Provider>
  );
};
