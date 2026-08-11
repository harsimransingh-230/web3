// // import { useMemo, useState } from "react";
// // import {
// //   FaArrowDown,
// //   FaCheckCircle,
// //   FaExchangeAlt,
// //   FaInfoCircle,
// //   FaSyncAlt,
// // } from "react-icons/fa";
// // import "./TokenSwap.css";

// // const TOKENS = [
// //   {
// //     symbol: "ETH",
// //     name: "Base Sepolia ETH",
// //     address: "Native",
// //     decimals: 18,
// //     priceUsd: 3300,
// //     liquidity: 280000,
// //     source: "Base faucet",
// //   },
// //   {
// //     symbol: "WETH",
// //     name: "Wrapped Ether",
// //     address: "0x4200000000000000000000000000000000000006",
// //     decimals: 18,
// //     priceUsd: 3300,
// //     liquidity: 260000,
// //     source: "Base docs",
// //   },
// //   {
// //     symbol: "USDC",
// //     name: "USD Coin",
// //     address: "0x036CbD53842c5426634e7929541eC2318f3dCF7e",
// //     decimals: 6,
// //     priceUsd: 1,
// //     liquidity: 180000,
// //     source: "Coinbase docs",
// //   },
// //   {
// //     symbol: "EURC",
// //     name: "Euro Coin",
// //     address: "CDP faucet asset",
// //     decimals: 6,
// //     priceUsd: 1.08,
// //     liquidity: 90000,
// //     source: "CDP faucet",
// //   },
// //   {
// //     symbol: "cbBTC",
// //     name: "Coinbase Wrapped BTC",
// //     address: "CDP faucet asset",
// //     decimals: 8,
// //     priceUsd: 114000,
// //     liquidity: 120000,
// //     source: "CDP faucet",
// //   },
// //   {
// //     symbol: "TASK",
// //     name: "Task 1 ERC-20 Token",
// //     address: "0x2215ca2F4a6186BF268e615e8365302d95012295",
// //     decimals: 18,
// //     priceUsd: 0.42,
// //     liquidity: 45000,
// //     source: "Project token",
// //   },
// // ];

// // function formatNumber(value, maximumFractionDigits = 6) {
// //   return new Intl.NumberFormat("en-US", {
// //     maximumFractionDigits,
// //   }).format(value);
// // }

// // function TokenOption({ token }) {
// //   return (
// //     <option value={token.symbol}>
// //       {token.symbol} - {token.name}
// //     </option>
// //   );
// // }

// // function TokenSwap() {
// //   const [fromSymbol, setFromSymbol] = useState("ETH");
// //   const [toSymbol, setToSymbol] = useState("USDC");
// //   const [amount, setAmount] = useState("1");
// //   const [slippage, setSlippage] = useState("0.5");
// //   const [status, setStatus] = useState("");
// //   const [receipt, setReceipt] = useState(null);
// //   const [isSwapping, setIsSwapping] = useState(false);

// //   const fromToken = TOKENS.find((token) => token.symbol === fromSymbol) ?? TOKENS[0];
// //   const toToken = TOKENS.find((token) => token.symbol === toSymbol) ?? TOKENS[2];

// //   const quote = useMemo(() => {
// //     const numericAmount = Number(amount);
// //     const numericSlippage = Number(slippage);

// //     if (!Number.isFinite(numericAmount) || numericAmount <= 0 || fromToken.symbol === toToken.symbol) {
// //       return {
// //         estimatedOutput: 0,
// //         minimumReceived: 0,
// //         priceImpact: 0,
// //         exchangeRate: 0,
// //       };
// //     }

// //     const grossOutput = (numericAmount * fromToken.priceUsd) / toToken.priceUsd;
// //     const tradeUsd = numericAmount * fromToken.priceUsd;
// //     const poolDepth = Math.min(fromToken.liquidity, toToken.liquidity);
// //     const priceImpact = Math.min((tradeUsd / poolDepth) * 100, 35);
// //     const estimatedOutput = grossOutput * (1 - priceImpact / 100);
// //     const minimumReceived = estimatedOutput * (1 - Math.max(numericSlippage, 0) / 100);
// //     const exchangeRate = fromToken.priceUsd / toToken.priceUsd;

// //     return {
// //       estimatedOutput,
// //       minimumReceived,
// //       priceImpact,
// //       exchangeRate,
// //     };
// //   }, [amount, fromToken, slippage, toToken]);

// //   async function handleSwap() {
// //     try {
// //       setReceipt(null);

// //       if (fromToken.symbol === toToken.symbol) {
// //         throw new Error("Choose two different tokens.");
// //       }

// //       if (!Number(amount) || Number(amount) <= 0) {
// //         throw new Error("Enter a swap amount greater than zero.");
// //       }

// //       setIsSwapping(true);
// //       setStatus("Processing swap...");

// //       await new Promise((resolve) => setTimeout(resolve, 700));

// //       const mockHash = `0x${crypto.randomUUID().replaceAll("-", "")}${crypto
// //         .randomUUID()
// //         .replaceAll("-", "")}`.slice(0, 66);

// //       setReceipt({
// //         hash: mockHash,
// //         fromAmount: `${amount} ${fromToken.symbol}`,
// //         toAmount: `${formatNumber(quote.estimatedOutput)} ${toToken.symbol}`,
// //         minimumReceived: `${formatNumber(quote.minimumReceived)} ${toToken.symbol}`,
// //         gas: "0.00000031 ETH",
// //       });
// //       setStatus("Swap completed successfully.");
// //     } catch (error) {
// //       setStatus(error.message);
// //     } finally {
// //       setIsSwapping(false);
// //     }
// //   }

// //   function flipTokens() {
// //     setFromSymbol(toSymbol);
// //     setToSymbol(fromSymbol);
// //   }

// //   return (
// //     <section className="swap-dashboard">
// //       <div className="swap-header">
// //         <div>
// //           <span className="swap-pill">Task 2 - Base Sepolia</span>
// //           <h1>Token Swap UI</h1>
// //           <p>Select Base Sepolia tokens, enter an amount, review impact and slippage, then preview the swap.</p>
// //         </div>
// //         <button type="button" className="refresh-btn" onClick={() => setStatus("Token list refreshed from saved Base Sepolia sources.")}>
// //           <FaSyncAlt />
// //           Refresh
// //         </button>
// //       </div>

// //       <div className="swap-layout">
// //         <div className="swap-card trade-card">
// //           <div className="token-box">
// //             <div className="token-box-header">
// //               <span>From</span>
// //               <span className="token-source">{fromToken.source}</span>
// //             </div>
// //             <div className="swap-input-row">
// //               <input
// //                 value={amount}
// //                 onChange={(event) => setAmount(event.target.value)}
// //                 inputMode="decimal"
// //                 placeholder="0.0"
// //               />
// //               <select value={fromSymbol} onChange={(event) => setFromSymbol(event.target.value)}>
// //                 {TOKENS.map((token) => (
// //                   <TokenOption key={token.symbol} token={token} />
// //                 ))}
// //               </select>
// //             </div>
// //             <p className="token-address">{fromToken.address}</p>
// //           </div>

// //           <button type="button" className="flip-btn" onClick={flipTokens} aria-label="Flip swap tokens">
// //             <FaArrowDown />
// //           </button>

// //           <div className="token-box">
// //             <div className="token-box-header">
// //               <span>To</span>
// //               <span className="token-source">{toToken.source}</span>
// //             </div>
// //             <div className="swap-input-row">
// //               <input value={quote.estimatedOutput ? formatNumber(quote.estimatedOutput) : ""} readOnly placeholder="0.0" />
// //               <select value={toSymbol} onChange={(event) => setToSymbol(event.target.value)}>
// //                 {TOKENS.map((token) => (
// //                   <TokenOption key={token.symbol} token={token} />
// //                 ))}
// //               </select>
// //             </div>
// //             <p className="token-address">{toToken.address}</p>
// //           </div>

// //           <div className="slippage-row">
// //             <label htmlFor="slippage">Slippage</label>
// //             <div>
// //               {[0.1, 0.5, 1].map((value) => (
// //                 <button
// //                   type="button"
// //                   key={value}
// //                   className={Number(slippage) === value ? "active" : ""}
// //                   onClick={() => setSlippage(String(value))}
// //                 >
// //                   {value}%
// //                 </button>
// //               ))}
// //               <input
// //                 id="slippage"
// //                 value={slippage}
// //                 onChange={(event) => setSlippage(event.target.value)}
// //                 inputMode="decimal"
// //               />
// //             </div>
// //           </div>

// //           <button
// //             type="button"
// //             className="swap-btn"
// //             onClick={handleSwap}
// //             disabled={isSwapping}
// //           >
// //             <FaExchangeAlt />
// //             {isSwapping ? "Swapping..." : "Swap"}
// //           </button>
// //         </div>

// //         <aside className="swap-card quote-card">
// //           <h2>Swap Details</h2>
// //           <div className="quote-line">
// //             <span>Estimated Output</span>
// //             <strong>{formatNumber(quote.estimatedOutput)} {toToken.symbol}</strong>
// //           </div>
// //           <div className="quote-line">
// //             <span>Minimum Received</span>
// //             <strong>{formatNumber(quote.minimumReceived)} {toToken.symbol}</strong>
// //           </div>
// //           <div className="quote-line">
// //             <span>Price Impact</span>
// //             <strong className={quote.priceImpact > 5 ? "warning" : ""}>{formatNumber(quote.priceImpact, 2)}%</strong>
// //           </div>
// //           <div className="quote-line">
// //             <span>Rate</span>
// //             <strong>1 {fromToken.symbol} = {formatNumber(quote.exchangeRate)} {toToken.symbol}</strong>
// //           </div>
// //           <div className="quote-note">
// //             <FaInfoCircle />
// //             <span>Estimates use UI-side testnet pricing and pool-depth assumptions. A router is required for a real onchain swap.</span>
// //           </div>
// //         </aside>
// //       </div>

// //       <div className="token-list-card">
// //         <h2>Base Sepolia Tokens</h2>
// //         <div className="token-table">
// //           {TOKENS.map((token) => (
// //             <div className="token-row" key={token.symbol}>
// //               <strong>{token.symbol}</strong>
// //               <span>{token.name}</span>
// //               <code>{token.address}</code>
// //               <small>{token.source}</small>
// //             </div>
// //           ))}
// //         </div>
// //       </div>

// //       {status && (
// //         <p className={`swap-status ${receipt ? "success" : ""}`}>
// //           {receipt && <FaCheckCircle />}
// //           {status}
// //         </p>
// //       )}

// //       {receipt && (
// //         <div className="swap-receipt">
// //           <h2>Swap Receipt</h2>
// //           <div className="quote-line">
// //             <span>Paid</span>
// //             <strong>{receipt.fromAmount}</strong>
// //           </div>
// //           <div className="quote-line">
// //             <span>Received</span>
// //             <strong>{receipt.toAmount}</strong>
// //           </div>
// //           <div className="quote-line">
// //             <span>Minimum Received</span>
// //             <strong>{receipt.minimumReceived}</strong>
// //           </div>
// //           <div className="quote-line">
// //             <span>Estimated Gas</span>
// //             <strong>{receipt.gas}</strong>
// //           </div>
// //           <div className="quote-line">
// //             <span>Transaction Hash</span>
// //             <strong>{receipt.hash}</strong>
// //           </div>
// //         </div>
// //       )}
// //     </section>
// //   );
// // }

// // export default TokenSwap;


























// // // import { useEffect, useMemo, useState } from "react";
// // // import {
// // //   FaArrowDown,
// // //   FaCheckCircle,
// // //   FaExchangeAlt,
// // //   FaInfoCircle,
// // //   FaSyncAlt,
// // //   FaWallet,
// // // } from "react-icons/fa";
// // // import { ethers } from "ethers";
// // // import "./TokenSwap.css";

// // // const BASE_SEPOLIA_CHAIN_ID = 84532;
// // // const BASE_SEPOLIA_RPC = "https://sepolia.base.org";

// // // const WETH_ADDRESS = "0x4200000000000000000000000000000000000006";

// // // const QUOTER_V2 =
// // //   "0x4e0caFF1Df1cCd7CF782FDdeD77f020699B57f1a";

// // // const SWAP_ROUTER =
// // //   "0x94cC0AaC535CCDB3C01d6787D6413C739ae12bc4";

// // // const V3_FACTORY =
// // //   "0x1F98431c8aD98523631AE4a59f267346ea31F984";

// // // const ERC20_ABI = [
// // //   "function balanceOf(address owner) view returns (uint256)",
// // //   "function decimals() view returns (uint8)",
// // //   "function symbol() view returns (string)",
// // //   "function allowance(address owner,address spender) view returns (uint256)",
// // //   "function approve(address spender,uint256 amount) returns (bool)",
// // // ];

// // // const FACTORY_ABI = [
// // //   "function getPool(address tokenA,address tokenB,uint24 fee) view returns (address pool)",
// // // ];

// // // const POOL_ABI = [
// // //   "function slot0() view returns (uint160 sqrtPriceX96,int24 tick,uint16 observationIndex,uint16 observationCardinality,uint16 observationCardinalityNext,uint8 feeProtocol,bool unlocked)",
// // // ];

// // // const QUOTER_ABI = [
// // //   "function quoteExactInputSingle((address tokenIn,address tokenOut,uint256 amountIn,uint24 fee,uint160 sqrtPriceLimitX96)) returns (uint256 amountOut,uint160 sqrtPriceX96After,uint32 initializedTicksCrossed,uint256 gasEstimate)",
// // // ];

// // // const ROUTER_ABI = [
// // //   "function exactInputSingle((address tokenIn,address tokenOut,uint24 fee,address recipient,uint256 amountIn,uint256 amountOutMinimum,uint160 sqrtPriceLimitX96)) payable returns (uint256 amountOut)",
// // //   "function multicall(bytes[] data) payable returns (bytes[] results)",
// // //   "function wrapETH(uint256 value) payable",
// // //   "function refundETH() payable",
// // // ];

// // // const TOKENS = [
// // //   {
// // //     symbol: "ETH",
// // //     name: "Base Sepolia ETH",
// // //     address: "Native",
// // //     decimals: 18,
// // //     source: "Base Sepolia",
// // //   },
// // //   {
// // //     symbol: "WETH",
// // //     name: "Wrapped Ether",
// // //     address: WETH_ADDRESS,
// // //     decimals: 18,
// // //     source: "Uniswap / Base",
// // //   },
// // //   {
// // //     symbol: "USDC",
// // //     name: "USD Coin",
// // //     address: "0x036CbD53842c5426634e7929541eC2318f3dCF7e",
// // //     decimals: 6,
// // //     source: "Base Sepolia USDC",
// // //   },
// // //   {
// // //     symbol: "EURC",
// // //     name: "Euro Coin",
// // //     address: "",
// // //     decimals: 6,
// // //     source: "No configured pool",
// // //   },
// // //   {
// // //     symbol: "cbBTC",
// // //     name: "Coinbase Wrapped BTC",
// // //     address: "",
// // //     decimals: 8,
// // //     source: "No configured pool",
// // //   },
// // //   {
// // //     symbol: "TASK",
// // //     name: "Task 1 ERC-20 Token",
// // //     address: "0x2215ca2F4a6186BF268e615e8365302d95012295",
// // //     decimals: 18,
// // //     source: "Project token",
// // //   },
// // // ];

// // // const V3_FEES = [100, 500, 3000, 10000];

// // // function formatNumber(value, maximumFractionDigits = 6) {
// // //   if (!Number.isFinite(Number(value))) return "0";

// // //   return new Intl.NumberFormat("en-US", {
// // //     maximumFractionDigits,
// // //   }).format(Number(value));
// // // }

// // // function shortenAddress(address) {
// // //   if (!address) return "";
// // //   return `${address.slice(0, 6)}...${address.slice(-4)}`;
// // // }

// // // function getTokenAddress(token) {
// // //   return token.symbol === "ETH" ? WETH_ADDRESS : token.address;
// // // }

// // // function TokenOption({ token }) {
// // //   const disabled = !token.address && token.symbol !== "ETH";

// // //   return (
// // //     <option value={token.symbol} disabled={disabled}>
// // //       {token.symbol} - {token.name}
// // //       {disabled ? " (unavailable)" : ""}
// // //     </option>
// // //   );
// // // }

// // // function TokenSwap() {
// // //   const [fromSymbol, setFromSymbol] = useState("ETH");
// // //   const [toSymbol, setToSymbol] = useState("USDC");
// // //   const [amount, setAmount] = useState("1");
// // //   const [slippage, setSlippage] = useState("0.5");

// // //   const [provider, setProvider] = useState(null);
// // //   const [signer, setSigner] = useState(null);
// // //   const [account, setAccount] = useState("");

// // //   const [fromBalance, setFromBalance] = useState("0");
// // //   const [toBalance, setToBalance] = useState("0");

// // //   const [quote, setQuote] = useState({
// // //     estimatedOutput: 0,
// // //     minimumReceived: 0,
// // //     priceImpact: 0,
// // //     exchangeRate: 0,
// // //     fee: null,
// // //     gasEstimate: null,
// // //   });

// // //   const [status, setStatus] = useState("");
// // //   const [receipt, setReceipt] = useState(null);
// // //   const [isSwapping, setIsSwapping] = useState(false);
// // //   const [isQuoting, setIsQuoting] = useState(false);

// // //   const fromToken =
// // //     TOKENS.find((token) => token.symbol === fromSymbol) ?? TOKENS[0];

// // //   const toToken =
// // //     TOKENS.find((token) => token.symbol === toSymbol) ?? TOKENS[2];

// // //   const hasWallet = Boolean(account);
// // //   const canQuote =
// // //     Boolean(amount) &&
// // //     Number(amount) > 0 &&
// // //     fromSymbol !== toSymbol &&
// // //     Boolean(getTokenAddress(fromToken)) &&
// // //     Boolean(getTokenAddress(toToken));

// // //   const formattedAccount = useMemo(
// // //     () => (account ? shortenAddress(account) : "Connect Wallet"),
// // //     [account]
// // //   );

// // //   async function switchToBaseSepolia() {
// // //     if (!window.ethereum) {
// // //       throw new Error("MetaMask or another injected wallet is required.");
// // //     }

// // //     const chainId = await window.ethereum.request({
// // //       method: "eth_chainId",
// // //     });

// // //     if (parseInt(chainId, 16) === BASE_SEPOLIA_CHAIN_ID) {
// // //       return;
// // //     }

// // //     try {
// // //       await window.ethereum.request({
// // //         method: "wallet_switchEthereumChain",
// // //         params: [
// // //           {
// // //             chainId: `0x${BASE_SEPOLIA_CHAIN_ID.toString(16)}`,
// // //           },
// // //         ],
// // //       });
// // //     } catch (error) {
// // //       if (error.code !== 4902) {
// // //         throw error;
// // //       }

// // //       await window.ethereum.request({
// // //         method: "wallet_addEthereumChain",
// // //         params: [
// // //           {
// // //             chainId: `0x${BASE_SEPOLIA_CHAIN_ID.toString(16)}`,
// // //             chainName: "Base Sepolia",
// // //             nativeCurrency: {
// // //               name: "Ether",
// // //               symbol: "ETH",
// // //               decimals: 18,
// // //             },
// // //             rpcUrls: [BASE_SEPOLIA_RPC],
// // //             blockExplorerUrls: ["https://sepolia.basescan.org"],
// // //           },
// // //         ],
// // //       });
// // //     }
// // //   }

// // //   async function connectWallet() {
// // //     try {
// // //       if (!window.ethereum) {
// // //         setStatus("Install MetaMask to connect your wallet.");
// // //         return;
// // //       }

// // //       await switchToBaseSepolia();

// // //       const web3Provider = new ethers.BrowserProvider(window.ethereum);

// // //       await web3Provider.send("eth_requestAccounts", []);

// // //       const web3Signer = await web3Provider.getSigner();
// // //       const address = await web3Signer.getAddress();

// // //       setProvider(web3Provider);
// // //       setSigner(web3Signer);
// // //       setAccount(address);

// // //       setStatus(`Wallet connected: ${shortenAddress(address)}`);
// // //     } catch (error) {
// // //       setStatus(error?.message || "Unable to connect wallet.");
// // //     }
// // //   }

// // //   async function loadBalances() {
// // //     if (!provider || !account) return;

// // //     try {
// // //       if (fromToken.symbol === "ETH") {
// // //         const balance = await provider.getBalance(account);
// // //         setFromBalance(
// // //           formatNumber(ethers.formatUnits(balance, 18), 6)
// // //         );
// // //       } else if (fromToken.address) {
// // //         const contract = new ethers.Contract(
// // //           fromToken.address,
// // //           ERC20_ABI,
// // //           provider
// // //         );

// // //         const balance = await contract.balanceOf(account);

// // //         setFromBalance(
// // //           formatNumber(
// // //             ethers.formatUnits(balance, fromToken.decimals),
// // //             6
// // //           )
// // //         );
// // //       }

// // //       if (toToken.symbol === "ETH") {
// // //         const balance = await provider.getBalance(account);
// // //         setToBalance(
// // //           formatNumber(ethers.formatUnits(balance, 18), 6)
// // //         );
// // //       } else if (toToken.address) {
// // //         const contract = new ethers.Contract(
// // //           toToken.address,
// // //           ERC20_ABI,
// // //           provider
// // //         );

// // //         const balance = await contract.balanceOf(account);

// // //         setToBalance(
// // //           formatNumber(
// // //             ethers.formatUnits(balance, toToken.decimals),
// // //             6
// // //           )
// // //         );
// // //       }
// // //     } catch (error) {
// // //       console.error("Balance error:", error);
// // //     }
// // //   }

// // //   async function findPool(tokenIn, tokenOut) {
// // //     const factory = new ethers.Contract(
// // //       V3_FACTORY,
// // //       FACTORY_ABI,
// // //       provider
// // //     );

// // //     for (const fee of V3_FEES) {
// // //       try {
// // //         const pool = await factory.getPool(tokenIn, tokenOut, fee);

// // //         if (pool && pool !== ethers.ZeroAddress) {
// // //           return {
// // //             pool,
// // //             fee,
// // //           };
// // //         }
// // //       } catch {
// // //         // Try next fee tier.
// // //       }
// // //     }

// // //     return null;
// // //   }

// // //   async function getQuote() {
// // //     if (!provider || !canQuote) {
// // //       setQuote({
// // //         estimatedOutput: 0,
// // //         minimumReceived: 0,
// // //         priceImpact: 0,
// // //         exchangeRate: 0,
// // //         fee: null,
// // //         gasEstimate: null,
// // //       });
// // //       return;
// // //     }

// // //     try {
// // //       setIsQuoting(true);

// // //       const tokenIn = getTokenAddress(fromToken);
// // //       const tokenOut = getTokenAddress(toToken);

// // //       const poolInfo = await findPool(tokenIn, tokenOut);

// // //       if (!poolInfo) {
// // //         setQuote({
// // //           estimatedOutput: 0,
// // //           minimumReceived: 0,
// // //           priceImpact: 0,
// // //           exchangeRate: 0,
// // //           fee: null,
// // //           gasEstimate: null,
// // //         });

// // //         setStatus(
// // //           `No Uniswap V3 pool found for ${fromToken.symbol}/${toToken.symbol}.`
// // //         );

// // //         return;
// // //       }

// // //       const amountIn = ethers.parseUnits(
// // //         amount,
// // //         fromToken.decimals
// // //       );

// // //       const quoter = new ethers.Contract(
// // //         QUOTER_V2,
// // //         QUOTER_ABI,
// // //         provider
// // //       );

// // //       const result = await quoter.quoteExactInputSingle.staticCall({
// // //         tokenIn,
// // //         tokenOut,
// // //         amountIn,
// // //         fee: poolInfo.fee,
// // //         sqrtPriceLimitX96: 0,
// // //       });

// // //       const outputAmount = result[0];

// // //       const estimatedOutputNumber = Number(
// // //         ethers.formatUnits(outputAmount, toToken.decimals)
// // //       );

// // //       const exchangeRate =
// // //         estimatedOutputNumber / Number(amount);

// // //       const slippageNumber = Math.max(Number(slippage) || 0, 0);

// // //       const minimumReceived =
// // //         estimatedOutputNumber *
// // //         (1 - slippageNumber / 100);

// // //       let priceImpact = 0;

// // //       /*
// // //        * Get the current pool price and compare it with
// // //        * the actual quote. This is a real on-chain quote,
// // //        * not a hardcoded USD assumption.
// // //        */
// // //       try {
// // //         const pool = new ethers.Contract(
// // //           poolInfo.pool,
// // //           POOL_ABI,
// // //           provider
// // //         );

// // //         const slot0 = await pool.slot0();

// // //         const sqrtPriceX96 = Number(slot0[0]);

// // //         if (Number.isFinite(sqrtPriceX96) && sqrtPriceX96 > 0) {
// // //           const rawPrice =
// // //             (sqrtPriceX96 * sqrtPriceX96) /
// // //             2 ** 192;

// // //           const token0IsInput =
// // //             tokenIn.toLower() <
// // //             tokenOut.toLower();

// // //           let spotOutput;

// // //           if (token0IsInput) {
// // //             spotOutput =
// // //               rawPrice *
// // //               10 ** (fromToken.decimals - toToken.decimals);
// // //           } else {
// // //             spotOutput =
// // //               (1 / rawPrice) *
// // //               10 ** (fromToken.decimals - toToken.decimals);
// // //           }

// // //           if (spotOutput > 0) {
// // //             const spotForTrade =
// // //               Number(amount) * spotOutput;

// // //             priceImpact = Math.max(
// // //               0,
// // //               ((spotForTrade - estimatedOutputNumber) /
// // //                 spotForTrade) *
// // //                 100
// // //             );
// // //           }
// // //         }
// // //       } catch (error) {
// // //         console.warn("Price impact calculation failed:", error);
// // //       }

// // //       setQuote({
// // //         estimatedOutput: estimatedOutputNumber,
// // //         minimumReceived,
// // //         priceImpact,
// // //         exchangeRate,
// // //         fee: poolInfo.fee,
// // //         gasEstimate: result[3]
// // //           ? ethers.formatUnits(result[3], 0)
// // //           : null,
// // //       });

// // //       setStatus("");
// // //     } catch (error) {
// // //       console.error("Quote error:", error);

// // //       setQuote({
// // //         estimatedOutput: 0,
// // //         minimumReceived: 0,
// // //         priceImpact: 0,
// // //         exchangeRate: 0,
// // //         fee: null,
// // //         gasEstimate: null,
// // //       });

// // //       setStatus(
// // //         "Unable to find a live Uniswap quote for this token pair."
// // //       );
// // //     } finally {
// // //       setIsQuoting(false);
// // //     }
// // //   }

// // //   async function handleSwap() {
// // //     try {
// // //       setReceipt(null);

// // //       if (!account || !signer) {
// // //         await connectWallet();
// // //         return;
// // //       }

// // //       if (fromToken.symbol === toToken.symbol) {
// // //         throw new Error("Choose two different tokens.");
// // //       }

// // //       if (!Number(amount) || Number(amount) <= 0) {
// // //         throw new Error(
// // //           "Enter a swap amount greater than zero."
// // //         );
// // //       }

// // //       if (!quote.estimatedOutput) {
// // //         throw new Error(
// // //           "No live Uniswap quote is available for this pair."
// // //         );
// // //       }

// // //       setIsSwapping(true);
// // //       setStatus("Preparing swap...");

// // //       const tokenIn = getTokenAddress(fromToken);
// // //       const tokenOut = getTokenAddress(toToken);

// // //       const poolInfo = await findPool(tokenIn, tokenOut);

// // //       if (!poolInfo) {
// // //         throw new Error(
// // //           "No Uniswap V3 pool exists for this pair."
// // //         );
// // //       }

// // //       const amountIn = ethers.parseUnits(
// // //         amount,
// // //         fromToken.decimals
// // //       );

// // //       const minimumReceived = ethers.parseUnits(
// // //         quote.minimumReceived.toFixed(toToken.decimals),
// // //         toToken.decimals
// // //       );

// // //       const router = new ethers.Contract(
// // //         SWAP_ROUTER,
// // //         ROUTER_ABI,
// // //         signer
// // //       );

// // //       const deadline =
// // //         Math.floor(Date.now() / 1000) + 60 * 10;

// // //       /*
// // //        * Native ETH is wrapped inside the router before
// // //        * executing the Uniswap V3 swap.
// // //        */
// // //       if (fromToken.symbol === "ETH") {
// // //         setStatus("Confirm the swap in your wallet...");

// // //         const wrapData = router.interface.encodeFunctionData(
// // //           "wrapETH",
// // //           [amountIn]
// // //         );

// // //         const swapData =
// // //           router.interface.encodeFunctionData(
// // //             "exactInputSingle",
// // //             [
// // //               {
// // //                 tokenIn: WETH_ADDRESS,
// // //                 tokenOut,
// // //                 fee: poolInfo.fee,
// // //                 recipient: account,
// // //                 amountIn,
// // //                 amountOutMinimum: minimumReceived,
// // //                 sqrtPriceLimitX96: 0,
// // //               },
// // //             ]
// // //           );

// // //         const refundData =
// // //           router.interface.encodeFunctionData(
// // //             "refundETH"
// // //           );

// // //         const transaction = await router.multicall(
// // //           [wrapData, swapData, refundData],
// // //           {
// // //             value: amountIn,
// // //             gasLimit: 800000,
// // //           }
// // //         );

// // //         setStatus(
// // //           "Transaction submitted. Waiting for confirmation..."
// // //         );

// // //         const confirmed = await transaction.wait();

// // //         setReceipt({
// // //           hash: confirmed.hash,
// // //           fromAmount: `${formatNumber(
// // //             amount
// // //           )} ${fromToken.symbol}`,
// // //           toAmount: `${formatNumber(
// // //             quote.estimatedOutput
// // //           )} ${toToken.symbol}`,
// // //           minimumReceived: `${formatNumber(
// // //             quote.minimumReceived
// // //           )} ${toToken.symbol}`,
// // //           gas: "Confirmed on-chain",
// // //         });

// // //         setStatus("Swap completed successfully.");
// // //       } else {
// // //         const tokenContract = new ethers.Contract(
// // //           tokenIn,
// // //           ERC20_ABI,
// // //           signer
// // //         );

// // //         const allowance = await tokenContract.allowance(
// // //           account,
// // //           SWAP_ROUTER
// // //         );

// // //         if (allowance < amountIn) {
// // //           setStatus(
// // //             `Approve ${fromToken.symbol} in your wallet...`
// // //           );

// // //           const approval =
// // //             await tokenContract.approve(
// // //               SWAP_ROUTER,
// // //               ethers.MaxUint256
// // //             );

// // //           await approval.wait();
// // //         }

// // //         setStatus("Confirm the swap in your wallet...");

// // //         const transaction =
// // //           await router.exactInputSingle(
// // //             {
// // //               tokenIn,
// // //               tokenOut,
// // //               fee: poolInfo.fee,
// // //               recipient: account,
// // //               amountIn,
// // //               amountOutMinimum: minimumReceived,
// // //               sqrtPriceLimitX96: 0,
// // //             },
// // //             {
// // //               gasLimit: 800000,
// // //             }
// // //           );

// // //         setStatus(
// // //           "Transaction submitted. Waiting for confirmation..."
// // //         );

// // //         const confirmed = await transaction.wait();

// // //         setReceipt({
// // //           hash: confirmed.hash,
// // //           fromAmount: `${formatNumber(
// // //             amount
// // //           )} ${fromToken.symbol}`,
// // //           toAmount: `${formatNumber(
// // //             quote.estimatedOutput
// // //           )} ${toToken.symbol}`,
// // //           minimumReceived: `${formatNumber(
// // //             quote.minimumReceived
// // //           )} ${toToken.symbol}`,
// // //           gas: "Confirmed on-chain",
// // //         });

// // //         setStatus("Swap completed successfully.");
// // //       }

// // //       await loadBalances();
// // //     } catch (error) {
// // //       console.error("Swap error:", error);

// // //       if (error?.code === "ACTION_REJECTED") {
// // //         setStatus("Transaction rejected in wallet.");
// // //       } else {
// // //         setStatus(
// // //           error?.shortMessage ||
// // //             error?.reason ||
// // //             error?.message ||
// // //             "Swap failed."
// // //         );
// // //       }
// // //     } finally {
// // //       setIsSwapping(false);
// // //     }
// // //   }

// // //   function flipTokens() {
// // //     setFromSymbol(toSymbol);
// // //     setToSymbol(fromSymbol);
// // //     setReceipt(null);
// // //     setStatus("");
// // //   }

// // //   async function refreshData() {
// // //     await loadBalances();
// // //     await getQuote();

// // //     if (account) {
// // //       setStatus("Live Base Sepolia data refreshed.");
// // //     } else {
// // //       setStatus("Connect your wallet to load live data.");
// // //     }
// // //   }

// // //   useEffect(() => {
// // //     if (!window.ethereum) return;

// // //     const handleAccountsChanged = (accounts) => {
// // //       if (!accounts.length) {
// // //         setAccount("");
// // //         setSigner(null);
// // //         setProvider(null);
// // //         return;
// // //       }

// // //       setAccount(accounts[0]);
// // //     };

// // //     const handleChainChanged = () => {
// // //       window.location.reload();
// // //     };

// // //     window.ethereum.on(
// // //       "accountsChanged",
// // //       handleAccountsChanged
// // //     );

// // //     window.ethereum.on(
// // //       "chainChanged",
// // //       handleChainChanged
// // //     );

// // //     return () => {
// // //       window.ethereum.removeListener(
// // //         "accountsChanged",
// // //         handleAccountsChanged
// // //       );

// // //       window.ethereum.removeListener(
// // //         "chainChanged",
// // //         handleChainChanged
// // //       );
// // //     };
// // //   }, []);

// // //   useEffect(() => {
// // //     if (!window.ethereum) return;

// // //     const setupProvider = async () => {
// // //       try {
// // //         const web3Provider =
// // //           new ethers.BrowserProvider(window.ethereum);

// // //         const accounts =
// // //           await web3Provider.listAccounts();

// // //         if (accounts.length) {
// // //           const web3Signer =
// // //             await web3Provider.getSigner();

// // //           setProvider(web3Provider);
// // //           setSigner(web3Signer);
// // //           setAccount(accounts[0].address);
// // //         }
// // //       } catch (error) {
// // //         console.error(error);
// // //       }
// // //     };

// // //     setupProvider();
// // //   }, []);

// // //   useEffect(() => {
// // //     if (!provider || !account) return;

// // //     loadBalances();
// // //   }, [
// // //     provider,
// // //     account,
// // //     fromSymbol,
// // //     toSymbol,
// // //   ]);

// // //   useEffect(() => {
// // //     const timer = setTimeout(() => {
// // //       getQuote();
// // //     }, 500);

// // //     return () => clearTimeout(timer);
// // //   }, [
// // //     provider,
// // //     amount,
// // //     fromSymbol,
// // //     toSymbol,
// // //     slippage,
// // //   ]);

// // //   return (
// // //     <section className="swap-dashboard">
// // //       <div className="swap-header">
// // //         <div>
// // //           <span className="swap-pill">
// // //             Task 2 - Base Sepolia
// // //           </span>

// // //           <h1>Token Swap UI</h1>

// // //           <p>
// // //             Select Base Sepolia tokens, connect your wallet,
// // //             review the live Uniswap quote and execute the swap.
// // //           </p>
// // //         </div>

// // //         <div className="header-actions">
// // //           <button
// // //             type="button"
// // //             className="refresh-btn"
// // //             onClick={refreshData}
// // //           >
// // //             <FaSyncAlt />
// // //             Refresh
// // //           </button>

// // //           <button
// // //             type="button"
// // //             className="wallet-btn"
// // //             onClick={connectWallet}
// // //           >
// // //             <FaWallet />
// // //             {formattedAccount}
// // //           </button>
// // //         </div>
// // //       </div>

// // //       <div className="swap-layout">
// // //         <div className="swap-card trade-card">
// // //           <div className="token-box">
// // //             <div className="token-box-header">
// // //               <span>From</span>

// // //               <span className="token-source">
// // //                 Balance: {fromBalance}
// // //               </span>
// // //             </div>

// // //             <div className="swap-input-row">
// // //               <input
// // //                 value={amount}
// // //                 onChange={(event) =>
// // //                   setAmount(event.target.value)
// // //                 }
// // //                 inputMode="decimal"
// // //                 placeholder="0.0"
// // //               />

// // //               <select
// // //                 value={fromSymbol}
// // //                 onChange={(event) =>
// // //                   setFromSymbol(event.target.value)
// // //                 }
// // //               >
// // //                 {TOKENS.map((token) => (
// // //                   <TokenOption
// // //                     key={token.symbol}
// // //                     token={token}
// // //                   />
// // //                 ))}
// // //               </select>
// // //             </div>

// // //             <p className="token-address">
// // //               {fromToken.address || "No contract configured"}
// // //             </p>
// // //           </div>

// // //           <button
// // //             type="button"
// // //             className="flip-btn"
// // //             onClick={flipTokens}
// // //             aria-label="Flip swap tokens"
// // //           >
// // //             <FaArrowDown />
// // //           </button>

// // //           <div className="token-box">
// // //             <div className="token-box-header">
// // //               <span>To</span>

// // //               <span className="token-source">
// // //                 Balance: {toBalance}
// // //               </span>
// // //             </div>

// // //             <div className="swap-input-row">
// // //               <input
// // //                 value={
// // //                   quote.estimatedOutput
// // //                     ? formatNumber(
// // //                         quote.estimatedOutput
// // //                       )
// // //                     : ""
// // //                 }
// // //                 readOnly
// // //                 placeholder={
// // //                   isQuoting ? "Getting quote..." : "0.0"
// // //                 }
// // //               />

// // //               <select
// // //                 value={toSymbol}
// // //                 onChange={(event) =>
// // //                   setToSymbol(event.target.value)
// // //                 }
// // //               >
// // //                 {TOKENS.map((token) => (
// // //                   <TokenOption
// // //                     key={token.symbol}
// // //                     token={token}
// // //                   />
// // //                 ))}
// // //               </select>
// // //             </div>

// // //             <p className="token-address">
// // //               {toToken.address || "No contract configured"}
// // //             </p>
// // //           </div>

// // //           <div className="slippage-row">
// // //             <label htmlFor="slippage">
// // //               Slippage
// // //             </label>

// // //             <div>
// // //               {[0.1, 0.5, 1].map((value) => (
// // //                 <button
// // //                   type="button"
// // //                   key={value}
// // //                   className={
// // //                     Number(slippage) === value
// // //                       ? "active"
// // //                       : ""
// // //                   }
// // //                   onClick={() =>
// // //                     setSlippage(String(value))
// // //                   }
// // //                 >
// // //                   {value}%
// // //                 </button>
// // //               ))}

// // //               <input
// // //                 id="slippage"
// // //                 value={slippage}
// // //                 onChange={(event) =>
// // //                   setSlippage(event.target.value)
// // //                 }
// // //                 inputMode="decimal"
// // //               />
// // //             </div>
// // //           </div>

// // //           <button
// // //             type="button"
// // //             className="swap-btn"
// // //             onClick={handleSwap}
// // //             disabled={
// // //               isSwapping ||
// // //               isQuoting ||
// // //               !canQuote
// // //             }
// // //           >
// // //             <FaExchangeAlt />

// // //             {!account
// // //               ? "Connect Wallet"
// // //               : isSwapping
// // //               ? "Swapping..."
// // //               : isQuoting
// // //               ? "Getting Quote..."
// // //               : "Swap"}
// // //           </button>
// // //         </div>

// // //         <aside className="swap-card quote-card">
// // //           <h2>Swap Details</h2>

// // //           <div className="quote-line">
// // //             <span>Estimated Output</span>

// // //             <strong>
// // //               {formatNumber(
// // //                 quote.estimatedOutput
// // //               )}{" "}
// // //               {toToken.symbol}
// // //             </strong>
// // //           </div>

// // //           <div className="quote-line">
// // //             <span>Minimum Received</span>

// // //             <strong>
// // //               {formatNumber(
// // //                 quote.minimumReceived
// // //               )}{" "}
// // //               {toToken.symbol}
// // //             </strong>
// // //           </div>

// // //           <div className="quote-line">
// // //             <span>Price Impact</span>

// // //             <strong
// // //               className={
// // //                 quote.priceImpact > 5
// // //                   ? "warning"
// // //                   : ""
// // //               }
// // //             >
// // //               {formatNumber(
// // //                 quote.priceImpact,
// // //                 2
// // //               )}
// // //               %
// // //             </strong>
// // //           </div>

// // //           <div className="quote-line">
// // //             <span>Rate</span>

// // //             <strong>
// // //               1 {fromToken.symbol} ={" "}
// // //               {formatNumber(
// // //                 quote.exchangeRate
// // //               )}{" "}
// // //               {toToken.symbol}
// // //             </strong>
// // //           </div>

// // //           <div className="quote-line">
// // //             <span>Pool Fee</span>

// // //             <strong>
// // //               {quote.fee
// // //                 ? `${quote.fee / 10000}%`
// // //                 : "--"}
// // //             </strong>
// // //           </div>

// // //           <div className="quote-note">
// // //             <FaInfoCircle />

// // //             <span>
// // //               Quotes are fetched from Uniswap V3 on
// // //               Base Sepolia. Swaps require a wallet with
// // //               Base Sepolia ETH and available liquidity.
// // //             </span>
// // //           </div>
// // //         </aside>
// // //       </div>

// // //       <div className="token-list-card">
// // //         <h2>Base Sepolia Tokens</h2>

// // //         <div className="token-table">
// // //           {TOKENS.map((token) => (
// // //             <div
// // //               className="token-row"
// // //               key={token.symbol}
// // //             >
// // //               <strong>{token.symbol}</strong>

// // //               <span>{token.name}</span>

// // //               <code>
// // //                 {token.address || "Not configured"}
// // //               </code>

// // //               <small>{token.source}</small>
// // //             </div>
// // //           ))}
// // //         </div>
// // //       </div>

// // //       {status && (
// // //         <p
// // //           className={`swap-status ${
// // //             receipt ? "success" : ""
// // //           }`}
// // //         >
// // //           {receipt && <FaCheckCircle />}
// // //           {status}
// // //         </p>
// // //       )}

// // //       {receipt && (
// // //         <div className="swap-receipt">
// // //           <h2>Swap Receipt</h2>

// // //           <div className="quote-line">
// // //             <span>Paid</span>

// // //             <strong>
// // //               {receipt.fromAmount}
// // //             </strong>
// // //           </div>

// // //           <div className="quote-line">
// // //             <span>Received</span>

// // //             <strong>
// // //               {receipt.toAmount}
// // //             </strong>
// // //           </div>

// // //           <div className="quote-line">
// // //             <span>Minimum Received</span>

// // //             <strong>
// // //               {receipt.minimumReceived}
// // //             </strong>
// // //           </div>

// // //           <div className="quote-line">
// // //             <span>Gas</span>

// // //             <strong>
// // //               {receipt.gas}
// // //             </strong>
// // //           </div>

// // //           <div className="quote-line">
// // //             <span>Transaction Hash</span>

// // //             <strong className="transaction-hash">
// // //               <a
// // //                 href={`https://sepolia.basescan.org/tx/${receipt.hash}`}
// // //                 target="_blank"
// // //                 rel="noreferrer"
// // //               >
// // //                 {shortenAddress(receipt.hash)}
// // //               </a>
// // //             </strong>
// // //           </div>
// // //         </div>
// // //       )}
// // //     </section>
// // //   );
// // // }

// // // export default TokenSwap;



// import { useMemo, useState } from "react";
// import {
//   FaArrowDown,
//   FaCheckCircle,
//   FaExchangeAlt,
//   FaInfoCircle,
//   FaSyncAlt,
// } from "react-icons/fa";
// import "./TokenSwap.css";

// const BASE_SEPOLIA_CHAIN_ID = 84532;

// const TOKENS = [
//   {
//     symbol: "ETH",
//     name: "Base Sepolia ETH",
//     address: "Native",
//     decimals: 18,
//     priceUsd: 3300,
//   },
//   {
//     symbol: "WETH",
//     name: "Wrapped Ether",
//     address: "0x4200000000000000000000000000000000000006",
//     decimals: 18,
//     priceUsd: 3300,
//   },
//   {
//     symbol: "USDC",
//     name: "USD Coin",
//     address: "0x036CbD53842c5426634e7929541eC2318f3dCF7e",
//     decimals: 6,
//     priceUsd: 1,
//   },
// ];

// const DEFAULT_SLIPPAGE = 0.5;

// function TokenSwap() {
//   const [fromToken, setFromToken] = useState(TOKENS[0]);
//   const [toToken, setToToken] = useState(TOKENS[2]);

//   const [amount, setAmount] = useState("");
//   const [slippage, setSlippage] = useState(DEFAULT_SLIPPAGE);

//   const [showFromTokens, setShowFromTokens] = useState(false);
//   const [showToTokens, setShowToTokens] = useState(false);

//   const [isSwapping, setIsSwapping] = useState(false);
//   const [swapSuccess, setSwapSuccess] = useState(false);

//   const priceImpact = useMemo(() => {
//     if (!amount || Number(amount) <= 0) {
//       return "0.00";
//     }

//     const value = Number(amount);

//     if (value < 10) return "0.12";
//     if (value < 100) return "0.28";
//     if (value < 500) return "0.64";
//     return "1.12";
//   }, [amount]);

//   const estimatedOutput = useMemo(() => {
//     if (!amount || Number(amount) <= 0) {
//       return "";
//     }

//     const inputAmount = Number(amount);

//     const output =
//       (inputAmount * fromToken.priceUsd) /
//       toToken.priceUsd;

//     const impact = Number(priceImpact) / 100;

//     const finalOutput = output * (1 - impact);

//     if (!Number.isFinite(finalOutput)) {
//       return "";
//     }

//     return finalOutput.toFixed(
//       toToken.decimals > 6 ? 6 : toToken.decimals
//     );
//   }, [amount, fromToken, toToken, priceImpact]);

//   const minimumReceived = useMemo(() => {
//     if (!estimatedOutput) return "";

//     const result =
//       Number(estimatedOutput) * (1 - Number(slippage) / 100);

//     return result.toFixed(
//       toToken.decimals > 6 ? 6 : toToken.decimals
//     );
//   }, [estimatedOutput, slippage, toToken]);

//   const swapTokens = () => {
//     const oldFromToken = fromToken;

//     setFromToken(toToken);
//     setToToken(oldFromToken);

//     setAmount("");
//     setSwapSuccess(false);
//   };

//   const handleSwap = () => {
//     if (!amount || Number(amount) <= 0) {
//       return;
//     }

//     setIsSwapping(true);
//     setSwapSuccess(false);

//     // Demo transaction.
//     // Replace this section with the real wallet/router transaction.
//     setTimeout(() => {
//       setIsSwapping(false);
//       setSwapSuccess(true);
//     }, 1500);
//   };

//   const selectFromToken = (token) => {
//     if (token.symbol === toToken.symbol) {
//       setToToken(fromToken);
//     }

//     setFromToken(token);
//     setShowFromTokens(false);
//     setSwapSuccess(false);
//   };

//   const selectToToken = (token) => {
//     if (token.symbol === fromToken.symbol) {
//       setFromToken(toToken);
//     }

//     setToToken(token);
//     setShowToTokens(false);
//     setSwapSuccess(false);
//   };

//   return (
//     <div className="token-swap-page">
//       <div className="token-swap-card">

//         <div className="swap-header">
//           <div>
//             <h2>Token Swap</h2>
//             <p>Swap tokens on Base Sepolia</p>
//           </div>

//           <button className="refresh-btn">
//             <FaSyncAlt />
//           </button>
//         </div>

//         <div className="network-badge">
//           <span className="network-dot"></span>
//           Base Sepolia
//           <span className="chain-id">
//             Chain ID: {BASE_SEPOLIA_CHAIN_ID}
//           </span>
//         </div>

//         {/* FROM TOKEN */}

//         <div className="token-input-box">
//           <div className="input-label-row">
//             <span>From</span>
//             <span>Balance: --</span>
//           </div>

//           <div className="amount-row">
//             <input
//               type="number"
//               min="0"
//               value={amount}
//               onChange={(e) => {
//                 setAmount(e.target.value);
//                 setSwapSuccess(false);
//               }}
//               placeholder="0.0"
//             />

//             <div className="token-selector-wrapper">
//               <button
//                 className="token-selector"
//                 onClick={() =>
//                   setShowFromTokens(!showFromTokens)
//                 }
//               >
//                 <div className="token-icon">
//                   {fromToken.symbol.charAt(0)}
//                 </div>

//                 <div>
//                   <strong>{fromToken.symbol}</strong>
//                   <small>{fromToken.name}</small>
//                 </div>

//                 <span>⌄</span>
//               </button>

//               {showFromTokens && (
//                 <div className="token-dropdown">
//                   {TOKENS.map((token) => (
//                     <button
//                       key={token.symbol}
//                       onClick={() => selectFromToken(token)}
//                     >
//                       <div className="token-icon">
//                         {token.symbol.charAt(0)}
//                       </div>

//                       <div>
//                         <strong>{token.symbol}</strong>
//                         <small>{token.name}</small>
//                       </div>
//                     </button>
//                   ))}
//                 </div>
//               )}
//             </div>
//           </div>

//           <div className="usd-value">
//             {amount
//               ? `≈ $${(
//                   Number(amount) * fromToken.priceUsd
//                 ).toFixed(2)}`
//               : "≈ $0.00"}
//           </div>
//         </div>

//         {/* SWITCH BUTTON */}

//         <div className="switch-container">
//           <button
//             className="switch-btn"
//             onClick={swapTokens}
//             title="Switch tokens"
//           >
//             <FaArrowDown />
//           </button>
//         </div>

//         {/* TO TOKEN */}

//         <div className="token-input-box">
//           <div className="input-label-row">
//             <span>To</span>
//             <span>Balance: --</span>
//           </div>

//           <div className="amount-row">
//             <input
//               type="text"
//               value={estimatedOutput}
//               readOnly
//               placeholder="0.0"
//             />

//             <div className="token-selector-wrapper">
//               <button
//                 className="token-selector"
//                 onClick={() =>
//                   setShowToTokens(!showToTokens)
//                 }
//               >
//                 <div className="token-icon">
//                   {toToken.symbol.charAt(0)}
//                 </div>

//                 <div>
//                   <strong>{toToken.symbol}</strong>
//                   <small>{toToken.name}</small>
//                 </div>

//                 <span>⌄</span>
//               </button>

//               {showToTokens && (
//                 <div className="token-dropdown">
//                   {TOKENS.map((token) => (
//                     <button
//                       key={token.symbol}
//                       onClick={() => selectToToken(token)}
//                     >
//                       <div className="token-icon">
//                         {token.symbol.charAt(0)}
//                       </div>

//                       <div>
//                         <strong>{token.symbol}</strong>
//                         <small>{token.name}</small>
//                       </div>
//                     </button>
//                   ))}
//                 </div>
//               )}
//             </div>
//           </div>

//           <div className="usd-value">
//             {estimatedOutput
//               ? `≈ $${(
//                   Number(estimatedOutput) * toToken.priceUsd
//                 ).toFixed(2)}`
//               : "≈ $0.00"}
//           </div>
//         </div>

//         {/* SLIPPAGE */}

//         <div className="settings-section">
//           <div className="setting-row">
//             <div className="setting-title">
//               <span>Slippage</span>
//               <FaInfoCircle />
//             </div>

//             <div className="slippage-options">
//               {[0.5, 1, 2].map((value) => (
//                 <button
//                   key={value}
//                   className={
//                     slippage === value ? "active" : ""
//                   }
//                   onClick={() => setSlippage(value)}
//                 >
//                   {value}%
//                 </button>
//               ))}

//               <input
//                 type="number"
//                 min="0"
//                 max="50"
//                 step="0.1"
//                 value={slippage}
//                 onChange={(e) =>
//                   setSlippage(Number(e.target.value))
//                 }
//               />
//               <span>%</span>
//             </div>
//           </div>
//         </div>

//         {/* SWAP INFORMATION */}

//         <div className="swap-details">
//           <div>
//             <span>
//               <FaExchangeAlt />
//               Price Impact
//             </span>
//             <strong>{priceImpact}%</strong>
//           </div>

//           <div>
//             <span>
//               <FaInfoCircle />
//               Slippage Tolerance
//             </span>
//             <strong>{slippage}%</strong>
//           </div>

//           <div>
//             <span>
//               <FaCheckCircle />
//               Minimum Received
//             </span>

//             <strong>
//               {minimumReceived
//                 ? `${minimumReceived} ${toToken.symbol}`
//                 : `0 ${toToken.symbol}`}
//             </strong>
//           </div>

//           <div>
//             <span>Rate</span>

//             <strong>
//               1 {fromToken.symbol} ≈{" "}
//               {(
//                 fromToken.priceUsd / toToken.priceUsd
//               ).toFixed(4)}{" "}
//               {toToken.symbol}
//             </strong>
//           </div>
//         </div>

//         {/* SWAP BUTTON */}

//         <button
//           className="swap-button"
//           onClick={handleSwap}
//           disabled={
//             !amount ||
//             Number(amount) <= 0 ||
//             isSwapping
//           }
//         >
//           {isSwapping
//             ? "Swapping..."
//             : `Swap ${fromToken.symbol} → ${toToken.symbol}`}
//         </button>

//         {swapSuccess && (
//           <div className="success-message">
//             <FaCheckCircle />

//             <div>
//               <strong>Swap simulated successfully</strong>
//               <span>
//                 {amount} {fromToken.symbol} →{" "}
//                 {estimatedOutput} {toToken.symbol}
//               </span>
//             </div>
//           </div>
//         )}

//         <div className="testnet-note">
//           <FaInfoCircle />

//           <span>
//             This interface is running on Base Sepolia
//             testnet. Connect a wallet and DEX router to
//             execute a real on-chain swap.
//           </span>
//         </div>
//       </div>
//     </div>
//   );
// }

// export default TokenSwap;





import { useCallback, useEffect, useMemo, useState } from "react";
import { ethers } from "ethers";
import {
  FaArrowDown,
  FaCheckCircle,
  FaExchangeAlt,
  FaInfoCircle,
  FaWallet,
} from "react-icons/fa";
import "./TokenSwap.css";

const BASE_SEPOLIA_CHAIN_ID = 84532;
const BASE_SEPOLIA_HEX = "0x14a34";
const BASE_SEPOLIA_RPC = "https://sepolia.base.org";

const SWAP_ROUTER =
  "0x94cC0AaC535CCDB3C01d6787D6413C739ae12bc4";

const QUOTER_V2 =
  "0xC5290058841028F1614F3A6F0F5816cAd0df5E27";

const WETH =
  "0x4200000000000000000000000000000000000006";

const USDC =
  "0x036CbD53842c5426634e7929541eC2318f3dCF7e";

const ERC20_ABI = [
  "function name() view returns (string)",
  "function symbol() view returns (string)",
  "function decimals() view returns (uint8)",
  "function balanceOf(address owner) view returns (uint256)",
  "function allowance(address owner, address spender) view returns (uint256)",
  "function approve(address spender, uint256 amount) returns (bool)",
];

const QUOTER_ABI = [
  "function quoteExactInputSingle((address tokenIn,address tokenOut,uint256 amountIn,uint24 fee,uint160 sqrtPriceLimitX96)) returns (uint256 amountOut,uint160 sqrtPriceX96After,uint32 initializedTicksCrossed,uint256 gasEstimate)",
];

const ROUTER_ABI = [
  "function exactInputSingle((address tokenIn,address tokenOut,uint24 fee,address recipient,uint256 amountIn,uint256 amountOutMinimum,uint160 sqrtPriceLimitX96)) payable returns (uint256 amountOut)",

  "function multicall(bytes[] calldata data) payable returns (bytes[] memory results)",

  "function unwrapWETH9(uint256 amountMinimum,address recipient) payable",
];

const TOKENS = [
  {
    symbol: "ETH",
    name: "Base Sepolia ETH",
    address: "Native",
    decimals: 18,
  },
  {
    symbol: "WETH",
    name: "Wrapped Ether",
    address: WETH,
    decimals: 18,
  },
  {
    symbol: "USDC",
    name: "USD Coin",
    address: USDC,
    decimals: 6,
  },
];

const FEE_TIERS = [100, 500, 3000, 10000];

function getRpcProvider() {
  return new ethers.JsonRpcProvider(BASE_SEPOLIA_RPC);
}

function getRealTokenAddress(token) {
  return token.address === "Native" ? WETH : token.address;
}

function isNative(token) {
  return token.address === "Native";
}

function formatAddress(address) {
  if (!address) return "";

  return `${address.slice(0, 6)}...${address.slice(-4)}`;
}

function formatAmount(value, decimals = 6) {
  if (value === "" || value === null || value === undefined) {
    return "0";
  }

  const number = Number(value);

  if (!Number.isFinite(number)) {
    return "0";
  }

  return number.toLocaleString(undefined, {
    maximumFractionDigits: decimals,
  });
}

function TokenSwap() {
  const [provider, setProvider] = useState(null);
  const [signer, setSigner] = useState(null);

  const [account, setAccount] = useState("");

  const [fromToken, setFromToken] = useState(TOKENS[0]);
  const [toToken, setToToken] = useState(TOKENS[2]);

  const [amount, setAmount] = useState("");
  const [estimatedOutput, setEstimatedOutput] = useState("");

  const [fromBalance, setFromBalance] = useState("0");
  const [toBalance, setToBalance] = useState("0");

  const [slippage, setSlippage] = useState(0.5);

  const [selectedFee, setSelectedFee] = useState(null);

  const [priceImpact, setPriceImpact] = useState("0.00");

  const [loadingQuote, setLoadingQuote] = useState(false);
  const [isSwapping, setIsSwapping] = useState(false);

  const [showFromTokens, setShowFromTokens] = useState(false);
  const [showToTokens, setShowToTokens] = useState(false);

  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const [txHash, setTxHash] = useState("");

  const isConnected = Boolean(account);

  /*
   * Connect MetaMask
   */
  const connectWallet = useCallback(async () => {
    try {
      setError("");
      setMessage("");

      if (!window.ethereum) {
        throw new Error(
          "MetaMask is not installed. Please install MetaMask first."
        );
      }

      const browserProvider =
        new ethers.BrowserProvider(window.ethereum);

      await browserProvider.send("eth_requestAccounts", []);

      const network = await browserProvider.getNetwork();

      if (Number(network.chainId) !== BASE_SEPOLIA_CHAIN_ID) {
        try {
          await window.ethereum.request({
            method: "wallet_switchEthereumChain",
            params: [
              {
                chainId: BASE_SEPOLIA_HEX,
              },
            ],
          });
        } catch (switchError) {
          if (switchError.code === 4902) {
            await window.ethereum.request({
              method: "wallet_addEthereumChain",
              params: [
                {
                  chainId: BASE_SEPOLIA_HEX,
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
          } else {
            throw switchError;
          }
        }
      }

      const updatedProvider =
        new ethers.BrowserProvider(window.ethereum);

      const updatedSigner =
        await updatedProvider.getSigner();

      const address =
        await updatedSigner.getAddress();

      setProvider(updatedProvider);
      setSigner(updatedSigner);
      setAccount(address);

      setMessage("Wallet connected successfully.");
    } catch (err) {
      console.error(err);

      setError(
        err?.shortMessage ||
          err?.message ||
          "Unable to connect wallet."
      );
    }
  }, []);

  /*
   * Disconnect UI state.
   *
   * MetaMask itself does not provide a programmatic
   * disconnect for normal browser accounts.
   */
  const disconnectWallet = () => {
    setAccount("");
    setSigner(null);
    setProvider(null);
    setFromBalance("0");
    setToBalance("0");
    setEstimatedOutput("");
    setTxHash("");
    setMessage("");
  };

  /*
   * Detect already connected wallet
   */
  useEffect(() => {
    const checkWallet = async () => {
      if (!window.ethereum) {
        return;
      }

      try {
        const browserProvider =
          new ethers.BrowserProvider(window.ethereum);

        const accounts =
          await browserProvider.send(
            "eth_accounts",
            []
          );

        if (accounts.length === 0) {
          return;
        }

        const network =
          await browserProvider.getNetwork();

        if (
          Number(network.chainId) !==
          BASE_SEPOLIA_CHAIN_ID
        ) {
          return;
        }

        const walletSigner =
          await browserProvider.getSigner();

        const address =
          await walletSigner.getAddress();

        setProvider(browserProvider);
        setSigner(walletSigner);
        setAccount(address);
      } catch (err) {
        console.error("Wallet check failed:", err);
      }
    };

    checkWallet();
  }, []);

  /*
   * MetaMask event listeners
   */
  useEffect(() => {
    if (!window.ethereum) {
      return;
    }

    const handleAccountsChanged = (accounts) => {
      if (!accounts.length) {
        disconnectWallet();
        return;
      }

      setAccount(accounts[0]);
    };

    const handleChainChanged = () => {
      window.location.reload();
    };

    window.ethereum.on(
      "accountsChanged",
      handleAccountsChanged
    );

    window.ethereum.on(
      "chainChanged",
      handleChainChanged
    );

    return () => {
      window.ethereum.removeListener(
        "accountsChanged",
        handleAccountsChanged
      );

      window.ethereum.removeListener(
        "chainChanged",
        handleChainChanged
      );
    };
  }, []);

  /*
   * Load token balance
   */
  const loadBalance = useCallback(
    async (token, walletAddress) => {
      if (!walletAddress) {
        return "0";
      }

      try {
        if (isNative(token)) {
          const balance =
            await getRpcProvider().getBalance(
              walletAddress
            );

          return ethers.formatEther(balance);
        }

        const contract = new ethers.Contract(
          token.address,
          ERC20_ABI,
          getRpcProvider()
        );

        const balance =
          await contract.balanceOf(walletAddress);

        return ethers.formatUnits(
          balance,
          token.decimals
        );
      } catch (err) {
        console.error("Balance error:", err);
        return "0";
      }
    },
    []
  );

  /*
   * Refresh balances
   */
  const refreshBalances = useCallback(async () => {
    if (!account) {
      return;
    }

    const [from, to] = await Promise.all([
      loadBalance(fromToken, account),
      loadBalance(toToken, account),
    ]);

    setFromBalance(from);
    setToBalance(to);
  }, [
    account,
    fromToken,
    toToken,
    loadBalance,
  ]);

  useEffect(() => {
    refreshBalances();
  }, [refreshBalances]);

  /*
   * Get a quote from Uniswap V3.
   *
   * We try the available fee tiers and use the
   * best successful result.
   */
  const getQuote = useCallback(
    async (inputAmount) => {
      if (!inputAmount || Number(inputAmount) <= 0) {
        setEstimatedOutput("");
        setSelectedFee(null);
        setPriceImpact("0.00");
        return;
      }

      if (
        fromToken.symbol === toToken.symbol
      ) {
        setEstimatedOutput(inputAmount);
        setSelectedFee(null);
        setPriceImpact("0.00");
        return;
      }

      setLoadingQuote(true);
      setError("");

      try {
        const readProvider =
          getRpcProvider();

        const quoter = new ethers.Contract(
          QUOTER_V2,
          QUOTER_ABI,
          readProvider
        );

        const tokenIn =
          getRealTokenAddress(fromToken);

        const tokenOut =
          getRealTokenAddress(toToken);

        const amountIn =
          ethers.parseUnits(
            inputAmount,
            fromToken.decimals
          );

        const quoteResults = [];

        for (const fee of FEE_TIERS) {
          try {
            const result =
              await quoter.quoteExactInputSingle.staticCall(
                {
                  tokenIn,
                  tokenOut,
                  amountIn,
                  fee,
                  sqrtPriceLimitX96: 0,
                }
              );

            const amountOut = result[0];

            if (amountOut > 0n) {
              quoteResults.push({
                fee,
                amountOut,
              });
            }
          } catch {
            // No pool / unusable fee tier.
          }
        }

        if (!quoteResults.length) {
          throw new Error(
            `No Uniswap V3 liquidity route found for ${fromToken.symbol}/${toToken.symbol} on Base Sepolia.`
          );
        }

        const best =
          quoteResults.reduce(
            (current, item) =>
              item.amountOut >
              current.amountOut
                ? item
                : current
          );

        const output =
          ethers.formatUnits(
            best.amountOut,
            toToken.decimals
          );

        setEstimatedOutput(output);
        setSelectedFee(best.fee);

        /*
         * Approximate price impact.
         *
         * We compare the requested quote with a
         * very small quote for the same pair.
         */
        try {
          const referenceAmount =
            ethers.parseUnits(
              "0.0001",
              fromToken.decimals
            );

          const reference =
            await quoter.quoteExactInputSingle.staticCall(
              {
                tokenIn,
                tokenOut,
                amountIn: referenceAmount,
                fee: best.fee,
                sqrtPriceLimitX96: 0,
              }
            );

          const referenceOut =
            Number(
              ethers.formatUnits(
                reference[0],
                toToken.decimals
              )
            );

          const currentOut =
            Number(output);

          const inputNumber =
            Number(inputAmount);

          if (
            referenceOut > 0 &&
            inputNumber > 0
          ) {
            const referenceRate =
              referenceOut / 0.0001;

            const currentRate =
              currentOut / inputNumber;

            const impact =
              Math.max(
                0,
                (1 -
                  currentRate /
                    referenceRate) *
                  100
              );

            setPriceImpact(
              impact.toFixed(2)
            );
          }
        } catch {
          setPriceImpact("0.00");
        }
      } catch (err) {
        console.error("Quote error:", err);

        setEstimatedOutput("");
        setSelectedFee(null);

        setError(
          err?.shortMessage ||
            err?.message ||
            "Unable to get a swap quote."
        );
      } finally {
        setLoadingQuote(false);
      }
    },
    [fromToken, toToken]
  );

  /*
   * Debounce quote requests while typing.
   */
  useEffect(() => {
    const timer = setTimeout(() => {
      getQuote(amount);
    }, 500);

    return () => clearTimeout(timer);
  }, [amount, getQuote]);

  /*
   * Calculate minimum received.
   */
  const minimumReceived = useMemo(() => {
    if (!estimatedOutput) {
      return "";
    }

    const output =
      Number(estimatedOutput);

    if (!Number.isFinite(output)) {
      return "";
    }

    const minimum =
      output *
      (1 - Number(slippage) / 100);

    return minimum.toFixed(
      toToken.decimals > 6 ? 6 : toToken.decimals
    );
  }, [
    estimatedOutput,
    slippage,
    toToken,
  ]);

  /*
   * Switch From and To.
   */
  const switchTokens = () => {
    const oldFrom = fromToken;

    setFromToken(toToken);
    setToToken(oldFrom);

    setAmount("");
    setEstimatedOutput("");
    setSelectedFee(null);
    setPriceImpact("0.00");
    setError("");
    setMessage("");
    setTxHash("");
  };

  /*
   * Select From token.
   */
  const selectFromToken = (token) => {
    if (
      token.symbol === toToken.symbol
    ) {
      setToToken(fromToken);
    }

    setFromToken(token);

    setShowFromTokens(false);
    setAmount("");
    setEstimatedOutput("");
    setSelectedFee(null);
    setError("");
    setMessage("");
  };

  /*
   * Select To token.
   */
  const selectToToken = (token) => {
    if (
      token.symbol === fromToken.symbol
    ) {
      setFromToken(toToken);
    }

    setToToken(token);

    setShowToTokens(false);
    setAmount("");
    setEstimatedOutput("");
    setSelectedFee(null);
    setError("");
    setMessage("");
  };

  /*
   * Approve ERC20 token.
   */
  const approveTokenIfNeeded = async (
    amountIn
  ) => {
    if (isNative(fromToken)) {
      return;
    }

    const tokenContract =
      new ethers.Contract(
        fromToken.address,
        ERC20_ABI,
        signer
      );

    const allowance =
      await tokenContract.allowance(
        account,
        SWAP_ROUTER
      );

    if (allowance >= amountIn) {
      return;
    }

    setMessage(
      `Approve ${fromToken.symbol} in MetaMask...`
    );

    const approvalTx =
      await tokenContract.approve(
        SWAP_ROUTER,
        ethers.MaxUint256
      );

    await approvalTx.wait();

    setMessage(
      `${fromToken.symbol} approved.`
    );
  };

  /*
   * Execute real swap.
   */
  const executeSwap = async () => {
    if (!signer) {
      setError(
        "Connect MetaMask before swapping."
      );
      return;
    }

    if (!amount || Number(amount) <= 0) {
      setError(
        "Enter an amount to swap."
      );
      return;
    }

    if (!estimatedOutput || !selectedFee) {
      setError(
        "Waiting for a valid Uniswap quote."
      );
      return;
    }

    if (
      fromToken.symbol === toToken.symbol
    ) {
      setError(
        "Choose two different tokens."
      );
      return;
    }

    setIsSwapping(true);
    setError("");
    setMessage("");
    setTxHash("");

    try {
      const network =
        await signer.provider.getNetwork();

      if (
        Number(network.chainId) !==
        BASE_SEPOLIA_CHAIN_ID
      ) {
        throw new Error(
          "Please switch MetaMask to Base Sepolia."
        );
      }

      const amountIn =
        ethers.parseUnits(
          amount,
          fromToken.decimals
        );

      const amountOutMinimum =
        ethers.parseUnits(
          minimumReceived,
          toToken.decimals
        );

      /*
       * Check user's balance.
       */
      const currentBalance =
        await loadBalance(
          fromToken,
          account
        );

      if (
        Number(currentBalance) <
        Number(amount)
      ) {
        throw new Error(
          `Insufficient ${fromToken.symbol} balance.`
        );
      }

      /*
       * ERC20 approval.
       */
      await approveTokenIfNeeded(
        amountIn
      );

      const router =
        new ethers.Contract(
          SWAP_ROUTER,
          ROUTER_ABI,
          signer
        );

      const tokenIn =
        getRealTokenAddress(fromToken);

      const tokenOut =
        getRealTokenAddress(toToken);

      /*
       * Case 1:
       *
       * ETH -> ERC20
       *
       * Router receives native ETH and wraps it
       * internally before swapping.
       */
      if (
        isNative(fromToken) &&
        !isNative(toToken)
      ) {
        setMessage(
          "Confirm the ETH swap in MetaMask..."
        );

        const tx =
          await router.exactInputSingle(
            {
              tokenIn,
              tokenOut,
              fee: selectedFee,
              recipient: account,
              amountIn,
              amountOutMinimum,
              sqrtPriceLimitX96: 0,
            },
            {
              value: amountIn,
            }
          );

        setTxHash(tx.hash);
        setMessage(
          "Transaction submitted. Waiting for confirmation..."
        );

        await tx.wait();

        setMessage(
          "Swap completed successfully."
        );
      }

      /*
       * Case 2:
       *
       * ERC20 -> ERC20
       */
      else if (
        !isNative(fromToken) &&
        !isNative(toToken)
      ) {
        setMessage(
          "Confirm the swap in MetaMask..."
        );

        const tx =
          await router.exactInputSingle({
            tokenIn,
            tokenOut,
            fee: selectedFee,
            recipient: account,
            amountIn,
            amountOutMinimum,
            sqrtPriceLimitX96: 0,
          });

        setTxHash(tx.hash);

        setMessage(
          "Transaction submitted. Waiting for confirmation..."
        );

        await tx.wait();

        setMessage(
          "Swap completed successfully."
        );
      }

      /*
       * Case 3:
       *
       * ERC20 -> ETH
       *
       * Swap to WETH first, then unwrap WETH
       * through the router's multicall.
       */
      else if (
        !isNative(fromToken) &&
        isNative(toToken)
      ) {
        const exactInputData =
          router.interface.encodeFunctionData(
            "exactInputSingle",
            [
              {
                tokenIn,
                tokenOut: WETH,
                fee: selectedFee,
                recipient: SWAP_ROUTER,
                amountIn,
                amountOutMinimum,
                sqrtPriceLimitX96: 0,
              },
            ]
          );

        const unwrapData =
          router.interface.encodeFunctionData(
            "unwrapWETH9",
            [
              amountOutMinimum,
              account,
            ]
          );

        setMessage(
          "Confirm the ETH swap in MetaMask..."
        );

        const tx =
          await router.multicall(
            [
              exactInputData,
              unwrapData,
            ]
          );

        setTxHash(tx.hash);

        setMessage(
          "Transaction submitted. Waiting for confirmation..."
        );

        await tx.wait();

        setMessage(
          "Swap completed successfully."
        );
      }

      await refreshBalances();

      setAmount("");
      setEstimatedOutput("");
      setSelectedFee(null);
      setPriceImpact("0.00");
    } catch (err) {
      console.error("Swap failed:", err);

      if (
        err?.code ===
        "ACTION_REJECTED"
      ) {
        setError(
          "Transaction was rejected in MetaMask."
        );
      } else if (
        err?.code ===
        "INSUFFICIENT_FUNDS"
      ) {
        setError(
          "Not enough ETH to pay for the transaction."
        );
      } else {
        setError(
          err?.shortMessage ||
            err?.reason ||
            err?.message ||
            "Swap transaction failed."
        );
      }
    } finally {
      setIsSwapping(false);
    }
  };

  return (
    <div className="token-swap-page">
      <div className="token-swap-card">

        {/* HEADER */}

        <div className="swap-header">
          <div>
            <h2>Token Swap</h2>
            <p>
              Swap tokens on Base Sepolia
            </p>
          </div>

          {!isConnected ? (
            <button
              className="connect-small-btn"
              onClick={connectWallet}
            >
              <FaWallet />
              Connect
            </button>
          ) : (
            <button
              className="wallet-address"
              onClick={disconnectWallet}
            >
              {formatAddress(account)}
            </button>
          )}
        </div>

        {/* NETWORK */}

        <div className="network-badge">
          <span className="network-dot"></span>

          <span>
            Base Sepolia
          </span>

          <span className="chain-id">
            84532
          </span>
        </div>

        {/* CONNECT WALLET */}

        {!isConnected && (
          <div className="wallet-box">
            <FaWallet />

            <div>
              <strong>
                Connect your wallet
              </strong>

              <span>
                Connect MetaMask to execute
                real on-chain swaps.
              </span>
            </div>

            <button
              onClick={connectWallet}
            >
              Connect Wallet
            </button>
          </div>
        )}

        {/* FROM */}

        <div className="token-input-box">
          <div className="input-label-row">
            <span>From</span>

            <span>
              Balance:{" "}
              {formatAmount(
                fromBalance,
                6
              )}
            </span>
          </div>

          <div className="amount-row">
            <input
              type="number"
              min="0"
              value={amount}
              onChange={(e) => {
                setAmount(
                  e.target.value
                );

                setError("");
                setMessage("");
                setTxHash("");
              }}
              placeholder="0.0"
            />

            <div className="token-selector-wrapper">
              <button
                className="token-selector"
                onClick={() =>
                  setShowFromTokens(
                    !showFromTokens
                  )
                }
              >
                <div className="token-icon">
                  {fromToken.symbol.charAt(
                    0
                  )}
                </div>

                <div>
                  <strong>
                    {fromToken.symbol}
                  </strong>

                  <small>
                    {fromToken.name}
                  </small>
                </div>

                <span>⌄</span>
              </button>

              {showFromTokens && (
                <div className="token-dropdown">
                  {TOKENS.map(
                    (token) => (
                      <button
                        key={
                          token.symbol
                        }
                        onClick={() =>
                          selectFromToken(
                            token
                          )
                        }
                      >
                        <div className="token-icon">
                          {token.symbol.charAt(
                            0
                          )}
                        </div>

                        <div>
                          <strong>
                            {
                              token.symbol
                            }
                          </strong>

                          <small>
                            {token.name}
                          </small>
                        </div>
                      </button>
                    )
                  )}
                </div>
              )}
            </div>
          </div>

          <div className="usd-value">
            {amount
              ? `${amount} ${fromToken.symbol}`
              : "Enter amount"}
          </div>
        </div>

        {/* SWITCH */}

        <div className="switch-container">
          <button
            className="switch-btn"
            onClick={switchTokens}
            title="Switch tokens"
          >
            <FaArrowDown />
          </button>
        </div>

        {/* TO */}

        <div className="token-input-box">
          <div className="input-label-row">
            <span>To</span>

            <span>
              Balance:{" "}
              {formatAmount(
                toBalance,
                6
              )}
            </span>
          </div>

          <div className="amount-row">
            <input
              type="text"
              readOnly
              value={
                loadingQuote
                  ? "Loading..."
                  : estimatedOutput
              }
              placeholder="0.0"
            />

            <div className="token-selector-wrapper">
              <button
                className="token-selector"
                onClick={() =>
                  setShowToTokens(
                    !showToTokens
                  )
                }
              >
                <div className="token-icon">
                  {toToken.symbol.charAt(
                    0
                  )}
                </div>

                <div>
                  <strong>
                    {toToken.symbol}
                  </strong>

                  <small>
                    {toToken.name}
                  </small>
                </div>

                <span>⌄</span>
              </button>

              {showToTokens && (
                <div className="token-dropdown">
                  {TOKENS.map(
                    (token) => (
                      <button
                        key={
                          token.symbol
                        }
                        onClick={() =>
                          selectToToken(
                            token
                          )
                        }
                      >
                        <div className="token-icon">
                          {token.symbol.charAt(
                            0
                          )}
                        </div>

                        <div>
                          <strong>
                            {
                              token.symbol
                            }
                          </strong>

                          <small>
                            {token.name}
                          </small>
                        </div>
                      </button>
                    )
                  )}
                </div>
              )}
            </div>
          </div>

          <div className="usd-value">
            {estimatedOutput
              ? `Estimated ${toToken.symbol}`
              : "Live Uniswap quote"}
          </div>
        </div>

        {/* SLIPPAGE */}

        <div className="settings-section">
          <div className="setting-row">
            <div className="setting-title">
              <span>Slippage</span>
              <FaInfoCircle />
            </div>

            <div className="slippage-options">
              {[0.5, 1, 2].map(
                (value) => (
                  <button
                    key={value}
                    className={
                      slippage === value
                        ? "active"
                        : ""
                    }
                    onClick={() =>
                      setSlippage(
                        value
                      )
                    }
                  >
                    {value}%
                  </button>
                )
              )}

              <input
                type="number"
                min="0.1"
                max="50"
                step="0.1"
                value={slippage}
                onChange={(e) =>
                  setSlippage(
                    Number(
                      e.target.value
                    )
                  )
                }
              />

              <span>%</span>
            </div>
          </div>
        </div>

        {/* DETAILS */}

        <div className="swap-details">
          <div>
            <span>
              <FaExchangeAlt />
              Price Impact
            </span>

            <strong>
              {priceImpact}%
            </strong>
          </div>

          <div>
            <span>
              <FaInfoCircle />
              Slippage
            </span>

            <strong>
              {slippage}%
            </strong>
          </div>

          <div>
            <span>
              <FaCheckCircle />
              Minimum Received
            </span>

            <strong>
              {minimumReceived
                ? `${formatAmount(
                    minimumReceived,
                    6
                  )} ${
                    toToken.symbol
                  }`
                : `0 ${toToken.symbol}`}
            </strong>
          </div>

          <div>
            <span>
              Uniswap Fee Tier
            </span>

            <strong>
              {selectedFee
                ? `${(
                    selectedFee /
                    10000
                  ).toFixed(2)}%`
                : "--"}
            </strong>
          </div>
        </div>

        {/* SWAP BUTTON */}

        <button
          className="swap-button"
          onClick={executeSwap}
          disabled={
            !isConnected ||
            !amount ||
            Number(amount) <= 0 ||
            !estimatedOutput ||
            loadingQuote ||
            isSwapping
          }
        >
          {!isConnected
            ? "Connect Wallet"
            : isSwapping
            ? "Confirming Swap..."
            : loadingQuote
            ? "Getting Quote..."
            : `Swap ${fromToken.symbol} → ${toToken.symbol}`}
        </button>

        {/* MESSAGE */}

        {message && (
          <div className="success-message">
            <FaCheckCircle />

            <div>
              <strong>
                {message}
              </strong>

              {txHash && (
                <a
                  href={`https://sepolia.basescan.org/tx/${txHash}`}
                  target="_blank"
                  rel="noreferrer"
                >
                  View transaction on BaseScan
                </a>
              )}
            </div>
          </div>
        )}

        {/* ERROR */}

        {error && (
          <div className="error-message">
            <FaInfoCircle />

            <span>
              {error}
            </span>
          </div>
        )}

        {/* TESTNET NOTE */}

        <div className="testnet-note">
          <FaInfoCircle />

          <span>
            Real transactions are executed on
            Base Sepolia through Uniswap V3.
            Only use testnet funds.
          </span>
        </div>
      </div>
    </div>
  );
}

export default TokenSwap;


















