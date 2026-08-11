import { useCallback, useEffect, useMemo, useState } from "react";
import {
  BrowserProvider,
  Contract,
  formatUnits,
  isAddress,
  JsonRpcProvider,
  parseUnits,
} from "ethers";
import "./ERC20Dashboard.css";

const DEFAULT_TOKEN_ADDRESS = "0x2215ca2F4a6186BF268e615e8365302d95012295";
const BASE_SEPOLIA_RPC = "https://sepolia.base.org";

const ERC20_ABI = [
  "function name() view returns (string)",
  "function symbol() view returns (string)",
  "function decimals() view returns (uint8)",
  "function totalSupply() view returns (uint256)",
  "function balanceOf(address owner) view returns (uint256)",
  "function transfer(address to, uint256 amount) returns (bool)",
  "function approve(address spender, uint256 amount) returns (bool)",
  "function allowance(address owner, address spender) view returns (uint256)",
];

const ERC20Dashboard = () => {
  const [tokenAddress, setTokenAddress] = useState(DEFAULT_TOKEN_ADDRESS);
  const [tokenName, setTokenName] = useState("-");
  const [tokenSymbol, setTokenSymbol] = useState("-");
  const [tokenDecimals, setTokenDecimals] = useState("-");
  const [totalSupply, setTotalSupply] = useState("-");
  const [balanceAddress, setBalanceAddress] = useState("");
  const [balance, setBalance] = useState("-");
  const [allowanceOwner, setAllowanceOwner] = useState("");
  const [allowanceSpender, setAllowanceSpender] = useState("");
  const [allowance, setAllowance] = useState("-");
  const [spenderAddress, setSpenderAddress] = useState("");
  const [recipientAddress, setRecipientAddress] = useState("");
  const [transferAmount, setTransferAmount] = useState("");
  const [approveAmount, setApproveAmount] = useState("");
  const [walletStatus, setWalletStatus] = useState("Wallet not connected");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [writeMessage, setWriteMessage] = useState("");

  const provider = useMemo(() => new JsonRpcProvider(BASE_SEPOLIA_RPC), []);

  const contract = useMemo(() => {
    if (!tokenAddress || !isAddress(tokenAddress)) {
      return null;
    }

    return new Contract(tokenAddress, ERC20_ABI, provider);
  }, [provider, tokenAddress]);

  const loadTokenMetadata = useCallback(async () => {
    if (!contract) {
      setError("Enter a valid token address to load contract data.");
      return;
    }

    setLoading(true);
    setError("");

    try {
      const [name, symbol, decimals, total] = await Promise.all([
        contract.name(),
        contract.symbol(),
        contract.decimals(),
        contract.totalSupply(),
      ]);

      setTokenName(name);
      setTokenSymbol(symbol);
      setTokenDecimals(String(decimals));
      setTotalSupply(formatUnits(total, decimals));
    } catch (loadError) {
      setError(`Unable to read token metadata: ${loadError.message}`);
    } finally {
      setLoading(false);
    }
  }, [contract]);

  useEffect(() => {
    loadTokenMetadata();
  }, [loadTokenMetadata]);

  const connectWallet = async () => {
    if (typeof window === "undefined" || !window.ethereum) {
      setWalletStatus("MetaMask is required for approve/transfer actions.");
      return;
    }

    try {
      const browserProvider = new BrowserProvider(window.ethereum);
      await browserProvider.send("eth_requestAccounts", []);
      const signer = await browserProvider.getSigner();
      const signerAddress = await signer.getAddress();
      setWalletStatus(`Wallet connected: ${signerAddress}`);
      setWriteMessage("");
    } catch (walletError) {
      setWalletStatus(`Wallet connection failed: ${walletError.message}`);
    }
  };

  const readBalance = async () => {
    if (!contract) {
      setError("Enter a valid token address first.");
      return;
    }

    if (!balanceAddress || !isAddress(balanceAddress)) {
      setError("Enter a valid wallet address to read the balance.");
      return;
    }

    setLoading(true);
    setError("");

    try {
      const decimals = await contract.decimals();
      const result = await contract.balanceOf(balanceAddress);
      setBalance(formatUnits(result, decimals));
    } catch (readError) {
      setError(`Balance read failed: ${readError.message}`);
    } finally {
      setLoading(false);
    }
  };

  const readAllowance = async () => {
    if (!contract) {
      setError("Enter a valid token address first.");
      return;
    }

    if (!allowanceOwner || !allowanceSpender) {
      setError("Provide both the owner wallet address and spender address.");
      return;
    }

    if (!isAddress(allowanceOwner) || !isAddress(allowanceSpender)) {
      setError("Both owner and spender addresses must be valid Ethereum addresses.");
      return;
    }

    setLoading(true);
    setError("");

    try {
      const decimals = await contract.decimals();
      const result = await contract.allowance(allowanceOwner, allowanceSpender);
      setAllowance(formatUnits(result, decimals));
    } catch (readError) {
      setError(`Allowance lookup failed: ${readError.message}`);
    } finally {
      setLoading(false);
    }
  };

  const transferTokens = async () => {
    if (!contract) {
      setError("Enter a valid token address first.");
      return;
    }

    if (!window.ethereum || !window.ethereum.request) {
      setWriteMessage("MetaMask is required to send a transfer transaction.");
      return;
    }

    if (!recipientAddress || !isAddress(recipientAddress)) {
      setWriteMessage("Enter a valid recipient address.");
      return;
    }

    if (!transferAmount) {
      setWriteMessage("Enter a token amount to transfer.");
      return;
    }

    try {
      setWriteMessage("Preparing transfer...");
      const browserProvider = new BrowserProvider(window.ethereum);
      await browserProvider.send("eth_requestAccounts", []);
      const decimals = await contract.decimals();
      const signer = await browserProvider.getSigner();
      const connectedContract = contract.connect(signer);
      const tx = await connectedContract.transfer(
        recipientAddress,
        parseUnits(transferAmount, decimals),
      );
      setWriteMessage(`Transfer sent: ${tx.hash}`);
    } catch (writeError) {
      setWriteMessage(`Transfer failed: ${writeError.message}`);
    }
  };

  const approveSpender = async () => {
    if (!contract) {
      setError("Enter a valid token address first.");
      return;
    }

    if (!window.ethereum || !window.ethereum.request) {
      setWriteMessage("MetaMask is required to approve a spender.");
      return;
    }

    if (!spenderAddress || !isAddress(spenderAddress)) {
      setWriteMessage("Enter a valid spender address.");
      return;
    }

    if (!approveAmount) {
      setWriteMessage("Enter the approval amount.");
      return;
    }

    try {
      setWriteMessage("Submitting approval...");
      const browserProvider = new BrowserProvider(window.ethereum);
      await browserProvider.send("eth_requestAccounts", []);
      const decimals = await contract.decimals();
      const signer = await browserProvider.getSigner();
      const connectedContract = contract.connect(signer);
      const tx = await connectedContract.approve(
        spenderAddress,
        parseUnits(approveAmount, decimals),
      );
      setWriteMessage(`Approval sent: ${tx.hash}`);
    } catch (writeError) {
      setWriteMessage(`Approval failed: ${writeError.message}`);
    }
  };

  return (
    <section className="erc20-dashboard">
      <div className="dashboard-card hero-card">
        <div>
          <p className="section-label">Task 1</p>
          <h1>ERC-20 Dashboard</h1>
        </div>

        <div className="token-address-row">
          <label htmlFor="token-address">Token address</label>
          <input
            id="token-address"
            value={tokenAddress}
            onChange={(event) => setTokenAddress(event.target.value.trim())}
            placeholder="Paste an ERC-20 contract address"
          />
          <button type="button" onClick={loadTokenMetadata}>
            Load token
          </button>
        </div>
      </div>

      <div className="dashboard-grid">
        <article className="dashboard-card">
          <h2>Read token information</h2>
          <div className="stat-grid">
            <div className="stat-box"><span>Name</span><strong>{tokenName}</strong></div>
            <div className="stat-box"><span>Symbol</span><strong>{tokenSymbol}</strong></div>
            <div className="stat-box"><span>Decimals</span><strong>{tokenDecimals}</strong></div>
            <div className="stat-box"><span>Total supply</span><strong>{totalSupply}</strong></div>
          </div>
        </article>

        <article className="dashboard-card">
          <h2>Read balance</h2>
          <div className="form-stack">
            <input
              value={balanceAddress}
              onChange={(event) => setBalanceAddress(event.target.value.trim())}
              placeholder="Wallet address"
            />
            <button type="button" onClick={readBalance}>Read balance</button>
            <div className="result-line"><span>Balance</span><strong>{balance}</strong></div>
          </div>
        </article>

        <article className="dashboard-card">
          <h2>Transfer tokens</h2>
          <div className="form-stack">
            <input
              value={recipientAddress}
              onChange={(event) => setRecipientAddress(event.target.value.trim())}
              placeholder="Recipient address"
            />
            <input
              value={transferAmount}
              onChange={(event) => setTransferAmount(event.target.value.trim())}
              placeholder="Amount"
            />
            <button type="button" onClick={transferTokens}>Transfer tokens</button>
          </div>
        </article>

        <article className="dashboard-card">
          <h2>Approve spender</h2>
          <div className="form-stack">
            <input
              value={spenderAddress}
              onChange={(event) => setSpenderAddress(event.target.value.trim())}
              placeholder="Spender address"
            />
            <input
              value={approveAmount}
              onChange={(event) => setApproveAmount(event.target.value.trim())}
              placeholder="Approval amount"
            />
            <button type="button" onClick={approveSpender}>Approve spender</button>
          </div>
        </article>

        <article className="dashboard-card">
          <h2>View allowance</h2>
          <div className="form-stack">
            <input
              value={allowanceOwner}
              onChange={(event) => setAllowanceOwner(event.target.value.trim())}
              placeholder="Owner address"
            />
            <input
              value={allowanceSpender}
              onChange={(event) => setAllowanceSpender(event.target.value.trim())}
              placeholder="Spender address"
            />
            <button type="button" onClick={readAllowance}>View allowance</button>
            <div className="result-line"><span>Allowance</span><strong>{allowance}</strong></div>
          </div>
        </article>

        <article className="dashboard-card">
          <h2>Wallet status</h2>
          <div className="form-stack">
            <p className="wallet-status">{walletStatus}</p>
            <button type="button" onClick={connectWallet}>Connect wallet</button>
            <p className="write-message">{writeMessage}</p>
          </div>
        </article>
      </div>

      {loading && <p className="info-banner">Loading token data...</p>}
      {error && <p className="error-banner">{error}</p>}
    </section>
  );
};

export default ERC20Dashboard;


// import React, { useState, useEffect, useCallback, useRef } from "react";
// import { ethers } from "ethers";
// import "./ERC20Dashboard.css";

// const ERC20_ABI = [
//   "function name() view returns (string)",
//   "function symbol() view returns (string)",
//   "function decimals() view returns (uint8)",
//   "function totalSupply() view returns (uint256)",
//   "function balanceOf(address) view returns (uint256)",
//   "function transfer(address to, uint256 amount) returns (bool)",
//   "function approve(address spender, uint256 amount) returns (bool)",
//   "function allowance(address owner, address spender) view returns (uint256)",
// ];

// const BASE_SEPOLIA = {
//   chainIdHex: "0x14A34", // 84532
//   chainIdDec: 84532,
//   params: {
//     chainId: "0x14A34",
//     chainName: "Base Sepolia",
//     nativeCurrency: { name: "Sepolia Ether", symbol: "ETH", decimals: 18 },
//     rpcUrls: ["https://sepolia.base.org"],
//     blockExplorerUrls: ["https://sepolia.basescan.org"],
//   },
// };

// const DEFAULT_TOKEN_ADDRESS = "0x2215ca2F4a6186BF268e615e8365302d95012295";

// const short = (a) => (a ? `${a.slice(0, 6)}…${a.slice(-4)}` : "");

// const fmt = (value, decimals) =>
//   Number(ethers.formatUnits(value, decimals)).toLocaleString(undefined, {
//     maximumFractionDigits: 6,
//   });

// export default function ERC20Dashboard() {
//   const [tokenAddress, setTokenAddress] = useState(DEFAULT_TOKEN_ADDRESS);
//   const [provider, setProvider] = useState(null);
//   const [signer, setSigner] = useState(null);
//   const [userAddress, setUserAddress] = useState(null);
//   const [chainId, setChainId] = useState(null);
// const [balance, setBalance] = useState("—");
//   const [tokenInfo, setTokenInfo] = useState({
//     name: "—",
//     symbol: "",
//     decimals: 18,
//     totalSupply: "—",
//   });
//   const [balance, setBalance] = useState("—");
//   const [tokenLoadError, setTokenLoadError] = useState("");

//   const [transferTo, setTransferTo] = useState("");
//   const [transferAmt, setTransferAmt] = useState("");
//   const [transferResult, setTransferResult] = useState("");

//   const [approveSpender, setApproveSpender] = useState("");
//   const [approveAmt, setApproveAmt] = useState("");
//   const [approveResult, setApproveResult] = useState("");

//   const [allowOwner, setAllowOwner] = useState("");
//   const [allowSpender, setAllowSpender] = useState("");
//   const [allowanceResult, setAllowanceResult] = useState("");

//   const [log, setLog] = useState([]);

//   const readContractRef = useRef(null);
//   const writeContractRef = useRef(null);

//   const pushLog = useCallback((kind, title, detail, txHash) => {
//     setLog((prev) => [
//       {
//         id: `${Date.now()}-${Math.random()}`,
//         kind,
//         title,
//         detail,
//         txHash,
//         time: new Date().toLocaleTimeString(),
//       },
//       ...prev,
//     ]);
//   }, []);

//   // ---- token loading (works read-only, without a wallet) ----
//   const loadToken = useCallback(
//     async (addr, activeProvider) => {
//       if (!ethers.isAddress(addr)) {
//         setTokenLoadError("Invalid contract address");
//         return;
//       }
//       setTokenLoadError("");
//       const readProvider =
//         activeProvider || new ethers.JsonRpcProvider(BASE_SEPOLIA.params.rpcUrls[0]);
//       const contract = new ethers.Contract(addr, ERC20_ABI, readProvider);
//       readContractRef.current = contract;
//       try {
//         const [name, symbol, decimals, supply] = await Promise.all([
//           contract.name(),
//           contract.symbol(),
//           contract.decimals(),
//           contract.totalSupply(),
//         ]);
//         setTokenInfo({
//           name,
//           symbol,
//           decimals: Number(decimals),
//           totalSupply: fmt(supply, decimals),
//         });
//         pushLog("read", "Token loaded", `${name} (${symbol}) · ${short(addr)}`);
//       } catch (err) {
//         setTokenLoadError("Could not read token at this address");
//         pushLog("err", "Could not read token", err.message?.slice(0, 140));
//       }
//     },
//     [pushLog]
//   );







//   useEffect(() => {
//     loadToken(DEFAULT_TOKEN_ADDRESS, null);
//     // eslint-disable-next-line react-hooks/exhaustive-deps
//   }, []);

//   useEffect(() => {
//     if (signer && readContractRef.current) {
//       writeContractRef.current = new ethers.Contract(tokenAddress, ERC20_ABI, signer);
//     }
//   }, [signer, tokenAddress]);

//   const refreshBalance = useCallback(async () => {
//     if (!readContractRef.current || !userAddress) {
//       pushLog("err", "Balance check needs both a wallet and a loaded token");
//       return;
//     }
//     try {
//       const bal = await readContractRef.current.balanceOf(userAddress);
//       const formatted = fmt(bal, tokenInfo.decimals);
//       setBalance(formatted);
//       pushLog("read", "Balance refreshed", `${formatted} ${tokenInfo.symbol}`);
//     } catch (err) {
//       pushLog("err", "Balance read failed", err.message?.slice(0, 120));
//     }
//   }, [userAddress, tokenInfo.decimals, tokenInfo.symbol, pushLog]);




//   useEffect(() => {
//     if (userAddress && readContractRef.current) refreshBalance();
//     // eslint-disable-next-line react-hooks/exhaustive-deps
//   }, [userAddress, tokenAddress]);

//   // ---- wallet connect ----
//   const switchToBaseSepolia = async () => {
//     try {
//       await window.ethereum.request({
//         method: "wallet_switchEthereumChain",
//         params: [{ chainId: BASE_SEPOLIA.chainIdHex }],
//       });
//     } catch (err) {
//       if (err.code === 4902) {
//         await window.ethereum.request({
//           method: "wallet_addEthereumChain",
//           params: [BASE_SEPOLIA.params],
//         });
//       } else {
//         throw err;
//       }
//     }
//   };

//   const connectWallet = async () => {
//     if (!window.ethereum) {
//       pushLog("err", "No wallet found", "Install MetaMask or another injected wallet");
//       return;
//     }
//     try {
//       const browserProvider = new ethers.BrowserProvider(window.ethereum);
//       await browserProvider.send("eth_requestAccounts", []);
//       await switchToBaseSepolia();
//       const net = await browserProvider.getNetwork();
//       const activeSigner = await browserProvider.getSigner();
//       const address = await activeSigner.getAddress();

//       setProvider(browserProvider);
//       setSigner(activeSigner);
//       setUserAddress(address);
//       setChainId(Number(net.chainId));

//       await loadToken(tokenAddress, browserProvider);
//       pushLog("read", "Wallet connected", short(address));

//       window.ethereum.on("accountsChanged", () => window.location.reload());
//       window.ethereum.on("chainChanged", () => window.location.reload());
//     } catch (err) {
//       pushLog("err", "Wallet connection failed", err.message?.slice(0, 120));
//     }
//   };





//   // ---- actions ----
//   const doTransfer = async () => {
//     if (!writeContractRef.current) {
//       setTransferResult("Connect a wallet first.");
//       return;
//     }
//     if (!ethers.isAddress(transferTo)) {
//       setTransferResult("Invalid recipient address.");
//       return;
//     }
//     if (!transferAmt || isNaN(Number(transferAmt))) {
//       setTransferResult("Enter a valid amount.");
//       return;
//     }
//     try {
//       setTransferResult("Confirm in wallet…");
//       const amount = ethers.parseUnits(transferAmt, tokenInfo.decimals);
//       const tx = await writeContractRef.current.transfer(transferTo, amount);
//       setTransferResult(`Pending… ${short(tx.hash)}`);
//       pushLog(
//         "write",
//         "Transfer submitted",
//         `${transferAmt} ${tokenInfo.symbol} → ${short(transferTo)}`,
//         tx.hash
//       );
//       await tx.wait();
//       setTransferResult(`Confirmed: sent ${transferAmt} ${tokenInfo.symbol} to ${short(transferTo)}`);
//       pushLog(
//         "write",
//         "Transfer confirmed",
//         `${transferAmt} ${tokenInfo.symbol} → ${short(transferTo)}`,
//         tx.hash
//       );
//       refreshBalance();
//     } catch (err) {
//       const msg = (err.reason || err.message || "unknown error").slice(0, 140);
//       setTransferResult("Failed: " + msg);
//       pushLog("err", "Transfer failed", msg);
//     }
//   };

//   const doApprove = async () => {
//     if (!writeContractRef.current) {
//       setApproveResult("Connect a wallet first.");
//       return;
//     }
//     if (!ethers.isAddress(approveSpender)) {
//       setApproveResult("Invalid spender address.");
//       return;
//     }
//     if (!approveAmt || isNaN(Number(approveAmt))) {
//       setApproveResult("Enter a valid amount.");
//       return;
//     }
//     try {
//       setApproveResult("Confirm in wallet…");
//       const amount = ethers.parseUnits(approveAmt, tokenInfo.decimals);
//       const tx = await writeContractRef.current.approve(approveSpender, amount);
//       setApproveResult(`Pending… ${short(tx.hash)}`);
//       pushLog(
//         "write",
//         "Approval submitted",
//         `${approveAmt} ${tokenInfo.symbol} → spender ${short(approveSpender)}`,
//         tx.hash
//       );
//       await tx.wait();
//       setApproveResult(
//         `Confirmed: approved ${approveAmt} ${tokenInfo.symbol} for ${short(approveSpender)}`
//       );
//       pushLog(
//         "write",
//         "Approval confirmed",
//         `${approveAmt} ${tokenInfo.symbol} → spender ${short(approveSpender)}`,
//         tx.hash
//       );
//     } catch (err) {
//       const msg = (err.reason || err.message || "unknown error").slice(0, 140);
//       setApproveResult("Failed: " + msg);
//       pushLog("err", "Approval failed", msg);
//     }
//   };

//   const checkAllowance = async () => {
//     if (!readContractRef.current) {
//       setAllowanceResult("Load a token first.");
//       return;
//     }
//     const owner = allowOwner.trim() || userAddress;
//     if (!owner || !ethers.isAddress(owner)) {
//       setAllowanceResult("Invalid owner address (or connect a wallet).");
//       return;
//     }
//     if (!ethers.isAddress(allowSpender)) {
//       setAllowanceResult("Invalid spender address.");
//       return;
//     }
//     try {
//       const allowance = await readContractRef.current.allowance(owner, allowSpender);
//       const formatted = fmt(allowance, tokenInfo.decimals);
//       setAllowanceResult(`${formatted} ${tokenInfo.symbol} approved for ${short(allowSpender)}`);
//       pushLog(
//         "read",
//         "Allowance checked",
//         `${short(owner)} → ${short(allowSpender)}: ${formatted} ${tokenInfo.symbol}`
//       );
//     } catch (err) {
//       const msg = err.message?.slice(0, 120);
//       setAllowanceResult("Read failed: " + msg);
//       pushLog("err", "Allowance read failed", msg);
//     }
//   };

//   const netOk = chainId === BASE_SEPOLIA.chainIdDec;

//   return (
//     <div className="ledger-page">
//       <div className="ledger-wrap">
//         <div className="eyebrow">
//           <span className="dot" />
//           READ · WRITE · BASE SEPOLIA TESTNET
//         </div>
//         <h1>Token Ledger</h1>
//         <p className="sub">
//           A minimal register for any ERC-20 on <b>Base Sepolia</b>. Point it at a contract
//           address, connect a wallet, and read, transfer, or approve — every action logged below
//           like a receipt.
//         </p>

//         <div className="walletbar">
//           <div className="status">
//             {userAddress ? (
//               <>
//                 <b>Connected:</b> {short(userAddress)}
//               </>
//             ) : (
//               <>
//                 <b>Not connected.</b> Connect a wallet to enable transfers and approvals.
//               </>
//             )}
//           </div>
//           <div className="walletbar-right">
//             <span className={`pill ${chainId ? (netOk ? "on" : "off") : "off"}`}>
//               {chainId ? (netOk ? "Base Sepolia ✓" : `wrong network (${chainId})`) : "no network"}
//             </span>
//             <button className="btn-accent" onClick={connectWallet} disabled={!!userAddress}>
//               {userAddress ? "Connected" : "Connect Wallet"}
//             </button>
//           </div>
//         </div>

//         <div className="ledger-card">
//           <div className="ledger-head">
//             <div className="token-id">
//               <div className="name">
//                 <span>{tokenInfo.name}</span>
//                 {tokenInfo.symbol && <span className="sym">{tokenInfo.symbol}</span>}
//               </div>
//               <div className="addr">{tokenAddress || "no contract loaded"}</div>
//               {tokenLoadError && <div className="addr error">{tokenLoadError}</div>}
//             </div>
//             <div className="meta-grid">
//               <div className="m">
//                 <div className="k">Decimals</div>
//                 <div className="v">{tokenInfo.decimals}</div>
//               </div>
//               <div className="m">
//                 <div className="k">Total Supply</div>
//                 <div className="v">{tokenInfo.totalSupply}</div>
//               </div>
//             </div>
//           </div>

//           <div className="token-input-row">
//             <label htmlFor="tokenAddrInput">Contract</label>
//             <input
//               id="tokenAddrInput"
//               type="text"
//               spellCheck="false"
//               value={tokenAddress}
//               onChange={(e) => setTokenAddress(e.target.value.trim())}
//               placeholder="0x… ERC-20 contract address"
//             />
//             <button className="btn-ghost" onClick={() => loadToken(tokenAddress, provider)}>
//               Load token
//             </button>
//           </div>

//           <div className="balance-hero">
//             <div>
//               <div className="k">Your balance</div>
//               <div className="v">
//                 {balance} <span>{tokenInfo.symbol}</span>
//               </div>
//             </div>
//             <button className="btn-ghost" onClick={refreshBalance}>
//               Refresh
//             </button>
//           </div>

//           {/* TRANSFER */}
//           <div className="line">
//             <div className="line-label">
//               <span className="tag">WRITE</span>
//               <span className="desc">transfer(to, amount) — send tokens from your connected wallet</span>
//             </div>
//             <div className="row">
//               <input
//                 type="text"
//                 placeholder="Recipient address 0x…"
//                 value={transferTo}
//                 onChange={(e) => setTransferTo(e.target.value.trim())}
//               />
//               <input
//                 type="text"
//                 className="amt"
//                 placeholder="Amount (e.g. 10.5)"
//                 value={transferAmt}
//                 onChange={(e) => setTransferAmt(e.target.value.trim())}
//               />
//               <button className="btn-accent" onClick={doTransfer}>
//                 Transfer
//               </button>
//             </div>
//             <div className="field-note">
//               Amount is entered in token units, not raw base units — decimals are applied automatically.
//             </div>
//             {transferResult && <div className="result-inline show">{transferResult}</div>}
//           </div>

//           {/* APPROVE */}
//           <div className="line">
//             <div className="line-label">
//               <span className="tag">WRITE</span>
//               <span className="desc">
//                 approve(spender, amount) — authorize a spender to move tokens on your behalf
//               </span>
//             </div>
//             <div className="row">
//               <input
//                 type="text"
//                 placeholder="Spender address 0x…"
//                 value={approveSpender}
//                 onChange={(e) => setApproveSpender(e.target.value.trim())}
//               />
//               <input
//                 type="text"
//                 className="amt"
//                 placeholder="Amount (e.g. 100)"
//                 value={approveAmt}
//                 onChange={(e) => setApproveAmt(e.target.value.trim())}
//               />
//               <button className="btn-accent" onClick={doApprove}>
//                 Approve
//               </button>
//             </div>
//             {approveResult && <div className="result-inline show">{approveResult}</div>}
//           </div>

//           {/* ALLOWANCE */}
//           <div className="line">
//             <div className="line-label">
//               <span className="tag">READ</span>
//               <span className="desc">
//                 allowance(owner, spender) — check how much a spender is authorized to move
//               </span>
//             </div>
//             <div className="row">
//               <input
//                 type="text"
//                 placeholder="Owner address (defaults to you)"
//                 value={allowOwner}
//                 onChange={(e) => setAllowOwner(e.target.value.trim())}
//               />
//               <input
//                 type="text"
//                 placeholder="Spender address 0x…"
//                 value={allowSpender}
//                 onChange={(e) => setAllowSpender(e.target.value.trim())}
//               />
//               <button className="btn-ghost" onClick={checkAllowance}>
//                 Check
//               </button>
//             </div>
//             {allowanceResult && <div className="result-inline show">{allowanceResult}</div>}
//           </div>
//         </div>

//         <div className="activity-title">Activity ledger</div>
//         <div className="log">
//           {log.length === 0 && (
//             <div className="empty-log">No entries yet. Actions you take will print here.</div>
//           )}
//           {log.map((entry) => (
//             <div className="stub" key={entry.id}>
//               <div className="left">
//                 <span className={`kind ${entry.kind}`}>{entry.kind.toUpperCase()}</span>
//                 <span>
//                   {entry.title}
//                   {entry.detail ? ` — ${entry.detail}` : ""}
//                 </span>
//               </div>
//               <div className="stub-right">
//                 {entry.txHash && (
//                   <a
//                     href={`https://sepolia.basescan.org/tx/${entry.txHash}`}
//                     target="_blank"
//                     rel="noopener noreferrer"
//                   >
//                     {short(entry.txHash)} ↗
//                   </a>
//                 )}
//                 <span className="time">{entry.time}</span>
//               </div>
//             </div>
//           ))}
//         </div>
//       </div>
//     </div>
//   );
// }