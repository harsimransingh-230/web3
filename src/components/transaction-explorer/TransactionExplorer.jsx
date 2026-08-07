import { useMemo, useState } from "react";
import {
  FaCheckCircle,
  FaCopy,
  FaCube,
  FaExclamationCircle,
  FaGasPump,
  FaListAlt,
  FaSearch,
} from "react-icons/fa";
import "./TransactionExplorer.css";

const transactions = [
  {
    hash: "0x4c62f64fcf8e8437e25f8764473665504d9aa32f742d1cdb728349d2f4b7c8b1",
    blockNumber: 18452710,
    status: "Success",
    from: "0x404b9eC7436B9f48331c4571704b3D2d2c0D3064",
    to: "0x7Bef32B8f7C3cC1bd54EF9a5c36d3A9A29A8d540",
    value: "250 USDC",
    gasUsed: "51,842",
    gasPrice: "0.0044 Gwei",
    transactionFee: "0.000000228 ETH",
    timestamp: "2026-08-07 12:21:09",
    method: "Transfer",
    logs: [
      "USDC transfer emitted by token contract.",
      "Sender and receiver balances updated.",
    ],
    events: [
      {
        name: "Transfer",
        contract: "USDC",
        data: "from: 0x404b...3064, to: 0x7Bef...d540, value: 250 USDC",
      },
    ],
  },
  {
    hash: "0x32ae1db3c458529c331f45613090023818875e829b62ac0fb8587ffb220ff108",
    blockNumber: 18452703,
    status: "Success",
    from: "0x58D6Ac6fFc43A0434528F412dC91c1D03Af9A19A",
    to: "0x404b9eC7436B9f48331c4571704b3D2d2c0D3064",
    value: "0 ETH",
    gasUsed: "67,104",
    gasPrice: "0.0042 Gwei",
    transactionFee: "0.000000282 ETH",
    timestamp: "2026-08-07 12:19:36",
    method: "Approve",
    logs: [
      "USDC allowance changed for spender address.",
      "Approval event indexed with owner, spender, and amount.",
    ],
    events: [
      {
        name: "Approval",
        contract: "USDC",
        data: "owner: 0x58D6...A19A, spender: 0x404b...3064, value: 1,000 USDC",
      },
    ],
  },
  {
    hash: "0x8b92f3e2c6a4d21bc87a97d76b4f9e310af7d2a96c62e4c4f1fb3b94b7230d42",
    blockNumber: 18452691,
    status: "Success",
    from: "0x9f2A6C0F5A9e5E8dB90cEc3aEa745B01F4d78C19",
    to: "0x4200000000000000000000000000000000000006",
    value: "0.215 ETH",
    gasUsed: "42,118",
    gasPrice: "0.0041 Gwei",
    transactionFee: "0.000000172 ETH",
    timestamp: "2026-08-07 12:16:44",
    method: "Transfer",
    logs: [
      "Wrapped ETH deposit emitted for sender address.",
      "Balance update recorded on WETH contract.",
    ],
    events: [
      {
        name: "Deposit",
        contract: "WETH",
        data: "dst: 0x9f2A...8C19, wad: 0.215 ETH",
      },
      {
        name: "Transfer",
        contract: "WETH",
        data: "from: 0x0000...0000, to: 0x9f2A...8C19",
      },
    ],
  },
  {
    hash: "0x2f3de7921ca5fa18bb4622a27c86fd0ff4956a8ef2dfd6eb17c9dcd781e2b722",
    blockNumber: 18452688,
    status: "Success",
    from: "0x7Bef32B8f7C3cC1bd54EF9a5c36d3A9A29A8d540",
    to: "0x111111125421ca6dc452d289314280a0f8842a65",
    value: "0 ETH",
    gasUsed: "156,904",
    gasPrice: "0.0057 Gwei",
    transactionFee: "0.000000894 ETH",
    timestamp: "2026-08-07 12:15:52",
    method: "Swap",
    logs: [
      "Router call executed with exact input parameters.",
      "Token allowance checked before swap execution.",
      "Swap settlement event emitted by liquidity pool.",
    ],
    events: [
      {
        name: "Approval",
        contract: "USDC",
        data: "owner: 0x7Bef...d540, spender: 0x1111...2a65",
      },
      {
        name: "Swap",
        contract: "BaseSwap Pool",
        data: "amountIn: 128.50 USDC, amountOut: 0.039 ETH",
      },
    ],
  },
  {
    hash: "0x67dd01d70e4e16765ec6da0263f621b47a1a5c7ef731cb9f047969d788824f5c",
    blockNumber: 18452673,
    status: "Failed",
    from: "0x42C77B7e815A1C43bd65c4b91d06f7f4f99CdB2A",
    to: "0x3a23f943181408eac424116af7b7790c94cb97a5",
    value: "0 ETH",
    gasUsed: "73,554",
    gasPrice: "0.0048 Gwei",
    transactionFee: "0.000000353 ETH",
    timestamp: "2026-08-07 12:13:17",
    method: "Execute",
    logs: [
      "Execution reverted by target contract.",
      "Gas consumed until revert point.",
    ],
    events: [
      {
        name: "Error",
        contract: "Executor",
        data: "reason: insufficient allowance",
      },
    ],
  },
  {
    hash: "0xaa456ff590603c4f85a7b3cd2650e4cb438a6feee8d9d09f7b6940cd639b6ef6",
    blockNumber: 18452652,
    status: "Success",
    from: "0x58D6Ac6fFc43A0434528F412dC91c1D03Af9A19A",
    to: "0x000000000022d473030f116ddee9f6b43ac78ba3",
    value: "0 ETH",
    gasUsed: "68,221",
    gasPrice: "0.0045 Gwei",
    transactionFee: "0.000000307 ETH",
    timestamp: "2026-08-07 12:09:33",
    method: "Approve",
    logs: [
      "Permit2 approval stored for token spender.",
      "Allowance expiration set on approval record.",
    ],
    events: [
      {
        name: "Approval",
        contract: "Permit2",
        data: "spender: 0x0000...ba3, amount: 1,000 USDC",
      },
    ],
  },
];

const shorten = (value) => `${value.slice(0, 8)}...${value.slice(-6)}`;

const TransactionExplorer = () => {
  const [query, setQuery] = useState("");
  const [selectedHash, setSelectedHash] = useState(transactions[0].hash);

  const filteredTransactions = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();

    if (!normalizedQuery) {
      return transactions;
    }

    return transactions.filter((transaction) =>
      [
        transaction.hash,
        transaction.blockNumber,
        transaction.from,
        transaction.to,
        transaction.status,
        transaction.method,
      ]
        .join(" ")
        .toLowerCase()
        .includes(normalizedQuery),
    );
  }, [query]);

  const selectedTransaction =
    filteredTransactions.find((transaction) => transaction.hash === selectedHash) ||
    filteredTransactions[0] ||
    null;

  const copyValue = async (value) => {
    if (navigator.clipboard) {
      await navigator.clipboard.writeText(value);
    }
  };

  return (
    <section className="transaction-explorer">
      <div className="tx-heading">
        <div>
          <p className="tx-eyebrow">Task 3</p>
          <h1>Transaction Explorer</h1>
        </div>
        <a
          className="explorer-link"
          href="https://sepolia.basescan.org/"
          target="_blank"
          rel="noreferrer"
        >
          Base Sepolia
        </a>
      </div>

      <label className="tx-search">
        <FaSearch />
        <input
          type="search"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="Search by address, transaction hash, block number, status, or method"
        />
      </label>

      <div className="tx-layout">
        <aside className="tx-results" aria-label="Transaction results">
          <div className="tx-results-header">
            <h2>Transactions</h2>
            <span>{filteredTransactions.length}</span>
          </div>

          {filteredTransactions.map((transaction) => (
            <button
              key={transaction.hash}
              type="button"
              className={`tx-result-card ${
                selectedTransaction?.hash === transaction.hash ? "active" : ""
              }`}
              onClick={() => setSelectedHash(transaction.hash)}
            >
              <div>
                <strong>{transaction.method}</strong>
                <span>{shorten(transaction.hash)}</span>
              </div>
              <span className={`tx-status ${transaction.status.toLowerCase()}`}>
                {transaction.status}
              </span>
            </button>
          ))}

          {filteredTransactions.length === 0 && (
            <div className="tx-empty">No matching transaction found.</div>
          )}
        </aside>

        {selectedTransaction && (
          <div className="tx-details">
            <div className="tx-panel tx-overview">
              <div className="tx-panel-header">
                <h2>Display</h2>
                <span className={`tx-status ${selectedTransaction.status.toLowerCase()}`}>
                  {selectedTransaction.status}
                </span>
              </div>

              <div className="detail-grid">
                <div>
                  <span>Transaction Hash</span>
                  <strong>{selectedTransaction.hash}</strong>
                  <button
                    type="button"
                    onClick={() => copyValue(selectedTransaction.hash)}
                    aria-label="Copy transaction hash"
                  >
                    <FaCopy />
                  </button>
                </div>
                <div>
                  <span>Block Number</span>
                  <strong>{selectedTransaction.blockNumber}</strong>
                  <FaCube />
                </div>
                <div>
                  <span>Address From</span>
                  <strong>{selectedTransaction.from}</strong>
                  <button
                    type="button"
                    onClick={() => copyValue(selectedTransaction.from)}
                    aria-label="Copy from address"
                  >
                    <FaCopy />
                  </button>
                </div>
                <div>
                  <span>Address To</span>
                  <strong>{selectedTransaction.to}</strong>
                  <button
                    type="button"
                    onClick={() => copyValue(selectedTransaction.to)}
                    aria-label="Copy to address"
                  >
                    <FaCopy />
                  </button>
                </div>
                <div>
                  <span>Value</span>
                  <strong>{selectedTransaction.value}</strong>
                </div>
                <div>
                  <span>Timestamp</span>
                  <strong>{selectedTransaction.timestamp}</strong>
                </div>
              </div>
            </div>

            <div className="tx-side-panels">
              <div className="tx-panel">
                <div className="tx-panel-header">
                  <h2>Gas</h2>
                  <FaGasPump />
                </div>
                <dl className="gas-list">
                  <div>
                    <dt>Gas Used</dt>
                    <dd>{selectedTransaction.gasUsed}</dd>
                  </div>
                  <div>
                    <dt>Gas Price</dt>
                    <dd>{selectedTransaction.gasPrice}</dd>
                  </div>
                  <div>
                    <dt>Transaction Fee</dt>
                    <dd>{selectedTransaction.transactionFee}</dd>
                  </div>
                </dl>
              </div>

              <div className="tx-panel">
                <div className="tx-panel-header">
                  <h2>Status</h2>
                  {selectedTransaction.status === "Success" ? (
                    <FaCheckCircle className="success-icon" />
                  ) : (
                    <FaExclamationCircle className="failed-icon" />
                  )}
                </div>
                <p className="status-copy">
                  {selectedTransaction.status === "Success"
                    ? "Transaction confirmed and included in a Base Sepolia block."
                    : "Transaction reverted during execution. Gas was still consumed."}
                </p>
              </div>
            </div>

            <div className="tx-panel">
              <div className="tx-panel-header">
                <h2>Logs</h2>
                <FaListAlt />
              </div>
              <ul className="tx-log-list">
                {selectedTransaction.logs.map((log) => (
                  <li key={log}>{log}</li>
                ))}
              </ul>
            </div>

            <div className="tx-panel">
              <div className="tx-panel-header">
                <h2>Events</h2>
                <span>{selectedTransaction.events.length}</span>
              </div>
              <div className="event-list">
                {selectedTransaction.events.map((event) => (
                  <article key={`${event.name}-${event.data}`} className="event-card">
                    <strong>{event.name}</strong>
                    <span>{event.contract}</span>
                    <p>{event.data}</p>
                  </article>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};

export default TransactionExplorer;
