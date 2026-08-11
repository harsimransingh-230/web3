// import { useState } from "react";
// import { ethers } from "ethers";
// import "./ERC20Dashboard.css";

// const BASE_SEPOLIA_CHAIN_ID = "0x14a34";
// const BASE_SEPOLIA_RPC = "https://sepolia.base.org";
// const DEFAULT_TOKEN_ADDRESS = "0x2215ca2F4a6186BF268e615e8365302d95012295";

// const ERC20_ABI = [
//   "function name() view returns (string)",
//   "function symbol() view returns (string)",
//   "function decimals() view returns (uint8)",
//   "function totalSupply() view returns (uint256)",
//   "function balanceOf(address account) view returns (uint256)",
//   "function transfer(address to, uint256 amount) returns (bool)",
//   "function approve(address spender, uint256 amount) returns (bool)",
//   "function allowance(address owner, address spender) view returns (uint256)",
// ];

// const initialTokenInfo = {
//   name: "-",
//   symbol: "-",
//   decimals: "-",
//   totalSupply: "-",
//   balance: "-",
//   allowance: "-",
// };

// function getProvider() {
//   if (typeof window === "undefined" || !window.ethereum) {
//     throw new Error("MetaMask or another injected wallet is required.");
//   }

//   return new ethers.BrowserProvider(window.ethereum);
// }

// function getReadProvider() {
//   return new ethers.JsonRpcProvider(BASE_SEPOLIA_RPC, 84532);
// }

// function formatTokenAmount(value, decimals) {
//   if (decimals === "-" || value === "-") {
//     return "-";
//   }

//   return ethers.formatUnits(value, decimals);
// }

// function ERC20Dashboard() {
//   const [tokenAddress, setTokenAddress] = useState(DEFAULT_TOKEN_ADDRESS);
//   const [walletAddress, setWalletAddress] = useState("");
//   const [balanceAddress, setBalanceAddress] = useState("");
//   const [allowanceOwner, setAllowanceOwner] = useState("");
//   const [allowanceSpender, setAllowanceSpender] = useState("");
//   const [transferTo, setTransferTo] = useState("");
//   const [transferAmount, setTransferAmount] = useState("");
//   const [approveSpender, setApproveSpender] = useState("");
//   const [approveAmount, setApproveAmount] = useState("");
//   const [tokenInfo, setTokenInfo] = useState(initialTokenInfo);
//   const [status, setStatus] = useState("");
//   const [isBusy, setIsBusy] = useState(false);

//   async function ensureBaseSepolia() {
//     const provider = getProvider();
//     const network = await provider.getNetwork();

//     if (network.chainId === 84532n) {
//       return provider;
//     }

//     try {
//       await window.ethereum.request({
//         method: "wallet_switchEthereumChain",
//         params: [{ chainId: BASE_SEPOLIA_CHAIN_ID }],
//       });
//     } catch (error) {
//       if (error.code !== 4902) {
//         throw error;
//       }

//       await window.ethereum.request({
//         method: "wallet_addEthereumChain",
//         params: [
//           {
//             chainId: BASE_SEPOLIA_CHAIN_ID,
//             chainName: "Base Sepolia",
//             nativeCurrency: { name: "Ether", symbol: "ETH", decimals: 18 },
//             rpcUrls: ["https://sepolia.base.org"],
//             blockExplorerUrls: ["https://sepolia.basescan.org"],
//           },
//         ],
//       });
//     }

//     return getProvider();
//   }

//   async function connectWallet() {
//     try {
//       setIsBusy(true);
//       setStatus("Connecting wallet...");
//       const provider = await ensureBaseSepolia();
//       const accounts = await provider.send("eth_requestAccounts", []);
//       setWalletAddress(accounts[0] ?? "");
//       setBalanceAddress(accounts[0] ?? "");
//       setAllowanceOwner(accounts[0] ?? "");
//       setStatus("Wallet connected on Base Sepolia.");
//     } catch (error) {
//       setStatus(error.message);
//     } finally {
//       setIsBusy(false);

//   }

//   async function loadTokenData() {
//     try {
//       setIsBusy(true);
//       setStatus("Reading token data...");

//       if (!ethers.isAddress(tokenAddress)) {
//         throw new Error("Enter a valid ERC-20 token address.");
//       }

//       const provider = getReadProvider();
//       const contract = new ethers.Contract(tokenAddress, ERC20_ABI, provider);
//       const [name, symbol, decimals, totalSupply] = await Promise.all([
//         contract.name(),
//         contract.symbol(),
//         contract.decimals(),
//         contract.totalSupply(),
//       ]);

//       let balance = "-";
//       const addressForBalance = balanceAddress || walletAddress;
//       if (ethers.isAddress(addressForBalance)) {
//         balance = await contract.balanceOf(addressForBalance);
//       }

//       let allowance = "-";
//       if (ethers.isAddress(allowanceOwner) && ethers.isAddress(allowanceSpender)) {
//         allowance = await contract.allowance(allowanceOwner, allowanceSpender);
//       }

//       setTokenInfo({
//         name,
//         symbol,
//         decimals,
//         totalSupply: formatTokenAmount(totalSupply, decimals),
//         balance: formatTokenAmount(balance, decimals),
//         allowance: formatTokenAmount(allowance, decimals),
//       });
//       setStatus("Token data loaded.");
//     } catch (error) {
//       setStatus(error.message);
//     } finally {
//       setIsBusy(false);
//     }
//   }

//   async function withSigner(action) {
//     if (!ethers.isAddress(tokenAddress)) {
//       throw new Error("Enter a valid ERC-20 token address.");
//     }

//     const provider = await ensureBaseSepolia();
//     await provider.send("eth_requestAccounts", []);
//     const signer = await provider.getSigner();
//     const contract = new ethers.Contract(tokenAddress, ERC20_ABI, signer);
//     return action(contract);
//   }

//   async function readDecimals() {
//     const provider = getReadProvider();
//     const contract = new ethers.Contract(tokenAddress, ERC20_ABI, provider);
//     return contract.decimals();
//   }

//   async function transferTokens(event) {
//     event.preventDefault();

//     try {
//       setIsBusy(true);
//       setStatus("Submitting transfer...");

//       if (!ethers.isAddress(transferTo)) {
//         throw new Error("Enter a valid recipient address.");
//       }

//       const decimals = tokenInfo.decimals === "-" ? await readDecimals() : tokenInfo.decimals;
//       const tx = await withSigner((contract) =>
//         contract.transfer(transferTo, ethers.parseUnits(transferAmount || "0", decimals)),
//       );
//       setStatus(`Transfer submitted: ${tx.hash}`);
//       await tx.wait();
//       setStatus(`Transfer confirmed: ${tx.hash}`);
//       await loadTokenData();
//     } catch (error) {
//       setStatus(error.message);
//     } finally {
//       setIsBusy(false);
//     }
//   }

//   async function approveTokens(event) {
//     event.preventDefault();

//     try {
//       setIsBusy(true);
//       setStatus("Submitting approval...");

//       if (!ethers.isAddress(approveSpender)) {
//         throw new Error("Enter a valid spender address.");
//       }

//       const decimals = tokenInfo.decimals === "-" ? await readDecimals() : tokenInfo.decimals;
//       const tx = await withSigner((contract) =>
//         contract.approve(approveSpender, ethers.parseUnits(approveAmount || "0", decimals)),
//       );
//       setStatus(`Approval submitted: ${tx.hash}`);
//       await tx.wait();
//       setAllowanceSpender(approveSpender);
//       setStatus(`Approval confirmed: ${tx.hash}`);
//       await loadTokenData();
//     } catch (error) {
//       setStatus(error.message);
//     } finally {
//       setIsBusy(false);
//     }
//   }

//   return (
//     <section className="erc20-dashboard">
//       <div className="erc20-header">
//         <div>
//           <span className="network-pil l">Base Sepolia</span>
//           <h1>ERC-20 Dashboard</h1>
//           <p>Read token details, check balances and allowances, transfer tokens, and approve spenders.</p>
//         </div>
//         <button type="button" className="primary-btn" onClick={connectWallet} disabled={isBusy}>
//           {walletAddress ? "Wallet Connected" : "Connect Wallet"}
//         </button>
//       </div>

//       <div className="erc20-panel">
//         <label htmlFor="tokenAddress">Token address</label>
//         <div className="address-row">
//           <input
//             id="tokenAddress"
//             value={tokenAddress}
//             onChange={(event) => setTokenAddress(event.target.value)}
//             placeholder="0x..."
//           />
//           <button type="button" className="primary-btn" onClick={loadTokenData} disabled={isBusy}>
//             Read Token
//           </button>
//         </div>
//       </div>

//       <div className="stat-grid">
//         <div className="stat-card">
//           <span>Name</span>
//           <strong>{tokenInfo.name}</strong>
//         </div>
//         <div className="stat-card">
//           <span>Symbol</span>
//           <strong>{tokenInfo.symbol}</strong>
//         </div>
//         <div className="stat-card">
//           <span>Decimals</span>
//           <strong>{tokenInfo.decimals}</strong>
//         </div>
//         <div className="stat-card">
//           <span>Total Supply</span>
//           <strong>{tokenInfo.totalSupply}</strong>
//         </div>
//       </div>

//       <div className="erc20-grid">
//         <form className="erc20-panel" onSubmit={(event) => {
//           event.preventDefault();
//           loadTokenData();
//         }}>
//           <h2>Balance</h2>
//           <label htmlFor="balanceAddress">Wallet address</label>
//           <input
//             id="balanceAddress"
//             value={balanceAddress}
//             onChange={(event) => setBalanceAddress(event.target.value)}
//             placeholder={walletAddress || "0x..."}
//           />
//           <div className="result-line">
//             <span>Balance</span>
//             <strong>{tokenInfo.balance}</strong>
//           </div>
//           <button type="submit" className="secondary-btn" disabled={isBusy}>
//             Read Balance
//           </button>
//         </form>

//         <form className="erc20-panel" onSubmit={transferTokens}>
//           <h2>Transfer</h2>
//           <label htmlFor="transferTo">Recipient</label>
//           <input
//             id="transferTo"
//             value={transferTo}
//             onChange={(event) => setTransferTo(event.target.value)}
//             placeholder="0x..."
//           />
//           <label htmlFor="transferAmount">Amount</label>
//           <input
//             id="transferAmount"
//             value={transferAmount}
//             onChange={(event) => setTransferAmount(event.target.value)}
//             placeholder="0.0"
//           />
//           <button type="submit" className="primary-btn" disabled={isBusy}>
//             Transfer Tokens
//           </button>
//         </form>

//         <form className="erc20-panel" onSubmit={approveTokens}>
//           <h2>Approve</h2>
//           <label htmlFor="approveSpender">Spender</label>
//           <input
//             id="approveSpender"
//             value={approveSpender}
//             onChange={(event) => setApproveSpender(event.target.value)}
//             placeholder="0x..."
//           />
//           <label htmlFor="approveAmount">Amount</label>
//           <input
//             id="approveAmount"
//             value={approveAmount}
//             onChange={(event) => setApproveAmount(event.target.value)}
//             placeholder="0.0"
//           />
//           <button type="submit" className="primary-btn" disabled={isBusy}>
//             Approve Spender
//           </button>
//         </form>

//         <form className="erc20-panel" onSubmit={(event) => {
//           event.preventDefault();
//           loadTokenData();
//         }}>
//           <h2>Allowance</h2>
//           <label htmlFor="allowanceOwner">Owner</label>
//           <input
//             id="allowanceOwner"
//             value={allowanceOwner}
//             onChange={(event) => setAllowanceOwner(event.target.value)}
//             placeholder={walletAddress || "0x..."}
//           />
//           <label htmlFor="allowanceSpender">Spender</label>
//           <input
//             id="allowanceSpender"
//             value={allowanceSpender}
//             onChange={(event) => setAllowanceSpender(event.target.value)}
//             placeholder="0x..."
//           />
//           <div className="result-line">
//             <span>Allowance</span>
//             <strong>{tokenInfo.allowance}</strong>
//           </div>
//           <button type="submit" className="secondary-btn" disabled={isBusy}>
//             View Allowance
//           </button>
//         </form>
//       </div>

//       {walletAddress && <p className="wallet-line">Connected: {walletAddress}</p>}
//       {status && <p className="status-line">{status}</p>}
//     </section>
//   );
// }

// export default ERC20Dashboard;




import { useState } from "react";
import { ethers } from "ethers";
import "./ERC20Dashboard.css";

const BASE_SEPOLIA_CHAIN_ID = "0x14a34";
const BASE_SEPOLIA_RPC = "https://sepolia.base.org";

const DEFAULT_TOKEN_ADDRESS =
  "0x2215ca2F4a6186BF268e615e8365302d95012295";

const ERC20_ABI = [
  "function name() view returns (string)",
  "function symbol() view returns (string)",
  "function decimals() view returns (uint8)",
  "function totalSupply() view returns (uint256)",
  "function balanceOf(address account) view returns (uint256)",
  "function transfer(address to, uint256 amount) returns (bool)",
  "function approve(address spender, uint256 amount) returns (bool)",
  "function allowance(address owner, address spender) view returns (uint256)",
];

const initialTokenInfo = {
  name: "-",
  symbol: "-",
  decimals: "-",
  totalSupply: "-",
  balance: "-",
  allowance: "-",
};

function getProvider() {
  if (typeof window === "undefined" || !window.ethereum) {
    throw new Error("MetaMask or another injected wallet is required.");
  }

  return new ethers.BrowserProvider(window.ethereum);
}

function getReadProvider() {
  return new ethers.JsonRpcProvider(BASE_SEPOLIA_RPC, 84532);
}

function formatTokenAmount(value, decimals) {
  if (value === "-" || decimals === "-") {
    return "-";
  }

  return ethers.formatUnits(value, decimals);
}

function getErrorMessage(error) {
  if (error?.code === 4001) {
    return "Transaction rejected by user.";
  }

  if (error?.code === "ACTION_REJECTED") {
    return "Transaction rejected by user.";
  }

  if (error?.reason) {
    return error.reason;
  }

  if (error?.shortMessage) {
    return error.shortMessage;
  }

  if (error?.message) {
    return error.message;
  }

  return "Something went wrong.";
}

function ERC20Dashboard() {
  const [tokenAddress, setTokenAddress] = useState(
    DEFAULT_TOKEN_ADDRESS
  );

  const [walletAddress, setWalletAddress] = useState("");
  const [balanceAddress, setBalanceAddress] = useState("");
  const [allowanceOwner, setAllowanceOwner] = useState("");
  const [allowanceSpender, setAllowanceSpender] = useState("");

  const [transferTo, setTransferTo] = useState("");
  const [transferAmount, setTransferAmount] = useState("");

  const [approveSpender, setApproveSpender] = useState("");
  const [approveAmount, setApproveAmount] = useState("");

  const [tokenInfo, setTokenInfo] = useState(initialTokenInfo);
  const [status, setStatus] = useState("");
  const [isBusy, setIsBusy] = useState(false);

  async function ensureBaseSepolia() {
    const provider = getProvider();
    const network = await provider.getNetwork();

    if (network.chainId === 84532n) {
      return provider;
    }

    try {
      await window.ethereum.request({
        method: "wallet_switchEthereumChain",
        params: [{ chainId: BASE_SEPOLIA_CHAIN_ID }],
      });
    } catch (error) {
      if (error.code !== 4902) {
        throw error;
      }

      await window.ethereum.request({
        method: "wallet_addEthereumChain",
        params: [
          {
            chainId: BASE_SEPOLIA_CHAIN_ID,
            chainName: "Base Sepolia",
            nativeCurrency: {
              name: "Ether",
              symbol: "ETH",
              decimals: 18,
            },
            rpcUrls: [BASE_SEPOLIA_RPC],
            blockExplorerUrls: [
              "https://sepolia.basescan.org",
            ],
          },
        ],
      });
    }

    return getProvider();
  }

  async function connectWallet() {
    try {
      setIsBusy(true);
      setStatus("Connecting wallet...");

      const provider = await ensureBaseSepolia();

      const accounts = await provider.send(
        "eth_requestAccounts",
        []
      );

      const address = accounts[0] ?? "";

      setWalletAddress(address);
      setBalanceAddress(address);
      setAllowanceOwner(address);

      setStatus("Wallet connected on Base Sepolia.");
    } catch (error) {
      setStatus(getErrorMessage(error));
    } finally {
      setIsBusy(false);
    }
  }

  async function loadTokenData() {
    try {
      setIsBusy(true);
      setStatus("Reading token data...");

      if (!ethers.isAddress(tokenAddress)) {
        throw new Error("Enter a valid ERC-20 token address.");
      }

      const provider = getReadProvider();

      const contract = new ethers.Contract(
        tokenAddress,
        ERC20_ABI,
        provider
      );

      const [name, symbol, decimals, totalSupply] =
        await Promise.all([
          contract.name(),
          contract.symbol(),
          contract.decimals(),
          contract.totalSupply(),
        ]);

      let balance = "-";

      const addressForBalance =
        balanceAddress || walletAddress;

      if (ethers.isAddress(addressForBalance)) {
        balance = await contract.balanceOf(
          addressForBalance
        );
      }

      let allowance = "-";

      if (
        ethers.isAddress(allowanceOwner) &&
        ethers.isAddress(allowanceSpender)
      ) {
        allowance = await contract.allowance(
          allowanceOwner,
          allowanceSpender
        );
      }

      setTokenInfo({
        name,
        symbol,
        decimals,
        totalSupply: formatTokenAmount(
          totalSupply,
          decimals
        ),
        balance: formatTokenAmount(balance, decimals),
        allowance: formatTokenAmount(
          allowance,
          decimals
        ),
      });

      setStatus("Token data loaded.");
    } catch (error) {
      setStatus(getErrorMessage(error));
    } finally {
      setIsBusy(false);
    }
  }

  async function withSigner(action) {
    if (!ethers.isAddress(tokenAddress)) {
      throw new Error("Enter a valid ERC-20 token address.");
    }

    const provider = await ensureBaseSepolia();

    await provider.send("eth_requestAccounts", []);

    const signer = await provider.getSigner();

    const contract = new ethers.Contract(
      tokenAddress,
      ERC20_ABI,
      signer
    );

    return action(contract);
  }

  async function readDecimals() {
    if (!ethers.isAddress(tokenAddress)) {
      throw new Error("Enter a valid ERC-20 token address.");
    }

    const provider = getReadProvider();

    const contract = new ethers.Contract(
      tokenAddress,
      ERC20_ABI,
      provider
    );

    return contract.decimals();
  }

  function validateAmount(amount) {
    if (!amount || Number(amount) <= 0) {
      throw new Error("Enter a valid amount greater than 0.");
    }

    if (!/^\d+(\.\d+)?$/.test(amount.trim())) {
      throw new Error("Enter a valid token amount.");
    }
  }

  async function transferTokens(event) {
    event.preventDefault();

    try {
      setIsBusy(true);
      setStatus("Preparing transfer...");

      if (!ethers.isAddress(transferTo)) {
        throw new Error(
          "Enter a valid recipient address."
        );
      }

      validateAmount(transferAmount);

      const decimals =
        tokenInfo.decimals === "-"
          ? await readDecimals()
          : tokenInfo.decimals;

      const amount = ethers.parseUnits(
        transferAmount.trim(),
        decimals
      );

      const tx = await withSigner((contract) =>
        contract.transfer(transferTo, amount)
      );

      setStatus(`Transfer submitted: ${tx.hash}`);

      await tx.wait();

      setStatus(`Transfer confirmed: ${tx.hash}`);

      await loadTokenData();
    } catch (error) {
      setStatus(getErrorMessage(error));
    } finally {
      setIsBusy(false);
    }
  }

  async function approveTokens(event) {
    event.preventDefault();

    try {
      setIsBusy(true);
      setStatus("Preparing approval...");

      if (!ethers.isAddress(approveSpender)) {
        throw new Error(
          "Enter a valid spender address."
        );
      }

      validateAmount(approveAmount);

      const decimals =
        tokenInfo.decimals === "-"
          ? await readDecimals()
          : tokenInfo.decimals;

      const amount = ethers.parseUnits(
        approveAmount.trim(),
        decimals
      );

      const tx = await withSigner((contract) =>
        contract.approve(approveSpender, amount)
      );

      setStatus(`Approval submitted: ${tx.hash}`);

      await tx.wait();

      setAllowanceSpender(approveSpender);

      setStatus(`Approval confirmed: ${tx.hash}`);

      await loadTokenData();
    } catch (error) {
      setStatus(getErrorMessage(error));
    } finally {
      setIsBusy(false);
    }
  }

  async function handleReadBalance(event) {
    event.preventDefault();
    await loadTokenData();
  }

  async function handleReadAllowance(event) {
    event.preventDefault();
    await loadTokenData();
  }

  return (
    <section className="erc20-dashboard">
      <div className="erc20-header">
        <div>
          <span className="network-pill">
            Base Sepolia
          </span>

          <h1>ERC-20 Dashboard</h1>

          <p>
            Read token details, check balances and
            allowances, transfer tokens, and approve
            spenders.
          </p>
        </div>

        <button
          type="button"
          className="primary-btn"
          onClick={connectWallet}
          disabled={isBusy}
        >
          {walletAddress
            ? "Wallet Connected"
            : "Connect Wallet"}
        </button>
      </div>

      <div className="erc20-panel">
        <label htmlFor="tokenAddress">
          Token address
        </label>

        <div className="address-row">
          <input
            id="tokenAddress"
            value={tokenAddress}
            onChange={(event) =>
              setTokenAddress(event.target.value)
            }
            placeholder="0x..."
          />

          <button
            type="button"
            className="primary-btn"
            onClick={loadTokenData}
            disabled={isBusy}
          >
            Read Token
          </button>
        </div>
      </div>

      <div className="stat-grid">
        <div className="stat-card">
          <span>Name</span>
          <strong>{tokenInfo.name}</strong>
        </div>

        <div className="stat-card">
          <span>Symbol</span>
          <strong>{tokenInfo.symbol}</strong>
        </div>

        <div className="stat-card">
          <span>Decimals</span>
          <strong>{tokenInfo.decimals}</strong>
        </div>

        <div className="stat-card">
          <span>Total Supply</span>
          <strong>{tokenInfo.totalSupply}</strong>
        </div>
      </div>

      <div className="erc20-grid">
        <form
          className="erc20-panel"
          onSubmit={handleReadBalance}
        >
          <h2>Balance</h2>

          <label htmlFor="balanceAddress">
            Wallet address
          </label>

          <input
            id="balanceAddress"
            value={balanceAddress}
            onChange={(event) =>
              setBalanceAddress(event.target.value)
            }
            placeholder={walletAddress || "0x..."}
          />

          <div className="result-line">
            <span>Balance</span>
            <strong>{tokenInfo.balance}</strong>
          </div>

          <button
            type="submit"
            className="secondary-btn"
            disabled={isBusy}
          >
            Read Balance
          </button>
        </form>

        <form
          className="erc20-panel"
          onSubmit={transferTokens}
        >
          <h2>Transfer</h2>

          <label htmlFor="transferTo">
            Recipient
          </label>

          <input
            id="transferTo"
            value={transferTo}
            onChange={(event) =>
              setTransferTo(event.target.value)
            }
            placeholder="0x..."
          />

          <label htmlFor="transferAmount">
            Amount
          </label>

          <input
            id="transferAmount"
            value={transferAmount}
            onChange={(event) =>
              setTransferAmount(event.target.value)
            }
            placeholder="0.0"
            inputMode="decimal"
          />

          <button
            type="submit"
            className="primary-btn"
            disabled={isBusy}
          >
            Transfer Tokens
          </button>
        </form>

        <form
          className="erc20-panel"
          onSubmit={approveTokens}
        >
          <h2>Approve</h2>

          <label htmlFor="approveSpender">
            Spender
          </label>

          <input
            id="approveSpender"
            value={approveSpender}
            onChange={(event) =>
              setApproveSpender(event.target.value)
            }
            placeholder="0x..."
          />

          <label htmlFor="approveAmount">
            Amount
          </label>

          <input
            id="approveAmount"
            value={approveAmount}
            onChange={(event) =>
              setApproveAmount(event.target.value)
            }
            placeholder="0.0"
            inputMode="decimal"
          />

          <button
            type="submit"
            className="primary-btn"
            disabled={isBusy}
          >
            Approve Spender
          </button>
        </form>

        <form
          className="erc20-panel"
          onSubmit={handleReadAllowance}
        >
          <h2>Allowance</h2>

          <label htmlFor="allowanceOwner">
            Owner
          </label>

          <input
            id="allowanceOwner"
            value={allowanceOwner}
            onChange={(event) =>
              setAllowanceOwner(event.target.value)
            }
            placeholder={walletAddress || "0x..."}
          />

          <label htmlFor="allowanceSpender">
            Spender
          </label>

          <input
            id="allowanceSpender"
            value={allowanceSpender}
            onChange={(event) =>
              setAllowanceSpender(event.target.value)
            }
            placeholder="0x..."
          />

          <div className="result-line">
            <span>Allowance</span>
            <strong>{tokenInfo.allowance}</strong>
          </div>

          <button
            type="submit"
            className="secondary-btn"
            disabled={isBusy}
          >
            View Allowance
          </button>
        </form>
      </div>

      {walletAddress && (
        <p className="wallet-line">
          Connected: {walletAddress}
        </p>
      )}

      {status && (
        <p className="status-line">
          {status}
        </p>
      )}
    </section>
  );
}

export default ERC20Dashboard;

