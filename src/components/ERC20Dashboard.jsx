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
