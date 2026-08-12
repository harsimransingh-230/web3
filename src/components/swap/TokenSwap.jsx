// import { useCallback, useEffect, useMemo, useState } from "react";
// import { ethers } from "ethers";
// import {
//   FaArrowDown,
//   FaCheckCircle,
//   FaExchangeAlt,
//   FaInfoCircle,
//   FaWallet,
// } from "react-icons/fa";
// import "./TokenSwap.css";


// const BASE_SEPOLIA_CHAIN_ID = 84532;
// const BASE_SEPOLIA_HEX = "0x14a34";
// const BASE_SEPOLIA_RPC = "https://sepolia.base.org";

// const SWAP_ROUTER =
//   "0x94cC0AaC535CCDB3C01d6787D6413C739ae12bc4";

// const QUOTER_V2 =
//   "0xC5290058841028F1614F3A6F0F5816cAd0df5E27";

// const WETH =
//   "0x4200000000000000000000000000000000000006";

// const USDC =
//   "0x036CbD53842c5426634e7929541eC2318f3dCF7e";

// const ERC20_ABI = [
//   "function name() view returns (string)",
//   "function symbol() view returns (string)",
//   "function decimals() view returns (uint8)",
//   "function balanceOf(address owner) view returns (uint256)",
//   "function allowance(address owner, address spender) view returns (uint256)",
//   "function approve(address spender, uint256 amount) returns (bool)",
// ];

// const QUOTER_ABI = [
//   "function quoteExactInputSingle((address tokenIn,address tokenOut,uint256 amountIn,uint24 fee,uint160 sqrtPriceLimitX96)) returns (uint256 amountOut,uint160 sqrtPriceX96After,uint32 initializedTicksCrossed,uint256 gasEstimate)",
// ];

// const ROUTER_ABI = [
//   "function exactInputSingle((address tokenIn,address tokenOut,uint24 fee,address recipient,uint256 amountIn,uint256 amountOutMinimum,uint160 sqrtPriceLimitX96)) payable returns (uint256 amountOut)",

//   "function multicall(bytes[] calldata data) payable returns (bytes[] memory results)",

//   "function unwrapWETH9(uint256 amountMinimum,address recipient) payable",
// ];

// const TOKENS = [
//   {
//     symbol: "ETH",
//     name: "Base Sepolia ETH",
//     address: "Native",
//     decimals: 18,
//   },
//   {
//     symbol: "WETH",
//     name: "Wrapped Ether",
//     address: WETH,
//     decimals: 18,
//   },
//   {
//     symbol: "USDC",
//     name: "USD Coin",
//     address: USDC,
//     decimals: 6,
//   },
// ];

// const FEE_TIERS = [100, 500, 3000, 10000];

// function getRpcProvider() {
//   return new ethers.JsonRpcProvider(BASE_SEPOLIA_RPC);
// }

// function getRealTokenAddress(token) {
//   return token.address === "Native" ? WETH : token.address;
// }

// function isNative(token) {
//   return token.address === "Native";
// }

// function formatAddress(address) {
//   if (!address) return "";

//   return `${address.slice(0, 6)}...${address.slice(-4)}`;
// }

// function formatAmount(value, decimals = 6) {
//   if (value === "" || value === null || value === undefined) {
//     return "0";
//   }

//   const number = Number(value);

//   if (!Number.isFinite(number)) {
//     return "0";
//   }

//   return number.toLocaleString(undefined, {
//     maximumFractionDigits: decimals,
//   });
// }

// function TokenSwap() {
//   const [provider, setProvider] = useState(null);
//   const [signer, setSigner] = useState(null);

//   const [account, setAccount] = useState("");

//   const [fromToken, setFromToken] = useState(TOKENS[0]);
//   const [toToken, setToToken] = useState(TOKENS[2]);

//   const [amount, setAmount] = useState("");
//   const [estimatedOutput, setEstimatedOutput] = useState("");

//   const [fromBalance, setFromBalance] = useState("0");
//   const [toBalance, setToBalance] = useState("0");

//   const [slippage, setSlippage] = useState(0.5);

//   const [selectedFee, setSelectedFee] = useState(null);

//   const [priceImpact, setPriceImpact] = useState("0.00");

//   const [loadingQuote, setLoadingQuote] = useState(false);
//   const [isSwapping, setIsSwapping] = useState(false);

//   const [showFromTokens, setShowFromTokens] = useState(false);
//   const [showToTokens, setShowToTokens] = useState(false);

//   const [message, setMessage] = useState("");
//   const [error, setError] = useState("");

//   const [txHash, setTxHash] = useState("");

//   const isConnected = Boolean(account);

//   /*
//    * Connect MetaMask
//    */
//   const connectWallet = useCallback(async () => {
//     try {
//       setError("");
//       setMessage("");

//       if (!window.ethereum) {
//         throw new Error(
//           "MetaMask is not installed. Please install MetaMask first."
//         );
//       }
//         const browserProvider =
//         new ethers.BrowserProvider(window.ethereum);

//       await browserProvider.send("eth_requestAccounts", []);

//       const network = await browserProvider.getNetwork();

//       if (Number(network.chainId) !== BASE_SEPOLIA_CHAIN_ID) {
//         try {
//           await window.ethereum.request({
//             method: "wallet_switchEthereumChain",
//             params: [
//               {
//                 chainId: BASE_SEPOLIA_HEX,
//               },
//             ],
//           });
//         } catch (switchError) {
//           if (switchError.code === 4902) {
//             await window.ethereum.request({
//               method: "wallet_addEthereumChain",
//               params: [
//                 {
//                   chainId: BASE_SEPOLIA_HEX,
//                   chainName: "Base Sepolia",
//                   nativeCurrency: {
//                     name: "Ether",
//                     symbol: "ETH",
//                     decimals: 18,
//                   },
//                   rpcUrls: [BASE_SEPOLIA_RPC],
//                   blockExplorerUrls: [
//                     "https://sepolia.basescan.org",
//                   ],
//                 },
//               ],
//             });
//           } else {
//             throw switchError;
//           }
//         }
//       }

//       const updatedProvider =
//         new ethers.BrowserProvider(window.ethereum);

//       const updatedSigner =
//         await updatedProvider.getSigner();

//       const address =
//         await updatedSigner.getAddress();

//       setProvider(updatedProvider);
//       setSigner(updatedSigner);
//       setAccount(address);

//       setMessage("Wallet connected successfully.");
//     } catch (err) {
//       console.error(err);

//       setError(
//         err?.shortMessage ||
//           err?.message ||
//           "Unable to connect wallet."
//       );
//     }
//   }, []);

//   /*
//    * Disconnect UI state.
//    *
//    * MetaMask itself does not provide a programmatic
//    * disconnect for normal browser accounts.
//    */
//   const disconnectWallet = () => {
//     setAccount("");
//     setSigner(null);
//     setProvider(null);
//     setFromBalance("0");
//     setToBalance("0");
//     setEstimatedOutput("");
//     setTxHash("");
//     setMessage("");
//   };

//   /*
//    * Detect already connected wallet
//    */
//   useEffect(() => {
//     const checkWallet = async () => {
//       if (!window.ethereum) {
//         return;
//       }

//       try {
//         const browserProvider =
//           new ethers.BrowserProvider(window.ethereum);

//         const accounts =
//           await browserProvider.send(
//             "eth_accounts",
//             []
//           );

//         if (accounts.length === 0) {
//           return;
//         }

//         const network =
//           await browserProvider.getNetwork();

//         if (
//           Number(network.chainId) !==
//           BASE_SEPOLIA_CHAIN_ID
//         ) {
//           return;
//         }

//         const walletSigner =
//           await browserProvider.getSigner();

//         const address =
//           await walletSigner.getAddress();

//         setProvider(browserProvider);
//         setSigner(walletSigner);
//         setAccount(address);
//       } catch (err) {
//         console.error("Wallet check failed:", err);
//       }
//     };

//     checkWallet();
//   }, []);

//   /*
//    * MetaMask event listeners
//    */
//   useEffect(() => {
//     if (!window.ethereum) {
//       return;
//     }

//     const handleAccountsChanged = (accounts) => {
//       if (!accounts.length) {
//         disconnectWallet();
//         return;
//       }

//       setAccount(accounts[0]);
//     };

//     const handleChainChanged = () => {
//       window.location.reload();
//     };

//     window.ethereum.on(
//       "accountsChanged",
//       handleAccountsChanged
//     );

//     window.ethereum.on(
//       "chainChanged",
//       handleChainChanged
//     );

//     return () => {
//       window.ethereum.removeListener(
//         "accountsChanged",
//         handleAccountsChanged
//       );

//       window.ethereum.removeListener(
//         "chainChanged",
//         handleChainChanged
//       );
//     };
//   }, []);

//   /*
//    * Load token balance
//    */
//   const loadBalance = useCallback(
//     async (token, walletAddress) => {
//       if (!walletAddress) {
//         return "0";
//       }

//       try {
//         if (isNative(token)) {
//           const balance =
//             await getRpcProvider().getBalance(
//               walletAddress
//             );

//           return ethers.formatEther(balance);
//         }

//         const contract = new ethers.Contract(
//           token.address,
//           ERC20_ABI,
//           getRpcProvider()
//         );

//         const balance =
//           await contract.balanceOf(walletAddress);

//         return ethers.formatUnits(
//           balance,
//           token.decimals
//         );
//       } catch (err) {
//         console.error("Balance error:", err);
//         return "0";
//       }
//     },
//     []
//   );

//   /*
//    * Refresh balances
//    */
//   const refreshBalances = useCallback(async () => {
//     if (!account) {
//       return;
//     }

//     const [from, to] = await Promise.all([
//       loadBalance(fromToken, account),
//       loadBalance(toToken, account),
//     ]);

//     setFromBalance(from);
//     setToBalance(to);
//   }, [
//     account,
//     fromToken,
//     toToken,
//     loadBalance,
//   ]);

//   useEffect(() => {
//     refreshBalances();
//   }, [refreshBalances]);

//   /*
//    * Get a quote from Uniswap V3.
//    *
//    * We try the available fee tiers and use the
//    * best successful result.
//    */
//   const getQuote = useCallback(
//     async (inputAmount) => {
//       if (!inputAmount || Number(inputAmount) <= 0) {
//         setEstimatedOutput("");
//         setSelectedFee(null);
//         setPriceImpact("0.00");
//         return;
//       }

//       if (
//         fromToken.symbol === toToken.symbol
//       ) {
//         setEstimatedOutput(inputAmount);
//         setSelectedFee(null);
//         setPriceImpact("0.00");
//         return;
//       }

//       setLoadingQuote(true);
//       setError("");

//       try {
//         const readProvider =
//           getRpcProvider();

//         const quoter = new ethers.Contract(
//           QUOTER_V2,
//           QUOTER_ABI,
//           readProvider
//         );

//         const tokenIn =
//           getRealTokenAddress(fromToken);

//         const tokenOut =
//           getRealTokenAddress(toToken);

//         const amountIn =
//           ethers.parseUnits(
//             inputAmount,
//             fromToken.decimals
//           );

//         const quoteResults = [];

//         for (const fee of FEE_TIERS) {
//           try {
//             const result =
//               await quoter.quoteExactInputSingle.staticCall(
//                 {
//                   tokenIn,
//                   tokenOut,
//                   amountIn,
//                   fee,
//                   sqrtPriceLimitX96: 0,
//                 }
//               );

//             const amountOut = result[0];

//             if (amountOut > 0n) {
//               quoteResults.push({
//                 fee,
//                 amountOut,
//               });
//             }
//           } catch {
//             // No pool / unusable fee tier.
//           }
//         }

//         if (!quoteResults.length) {
//           throw new Error(
//             `No Uniswap V3 liquidity route found for ${fromToken.symbol}/${toToken.symbol} on Base Sepolia.`
//           );
//         }

//         const best =
//           quoteResults.reduce(
//             (current, item) =>
//               item.amountOut >
//               current.amountOut
//                 ? item
//                 : current
//           );

//         const output =
//           ethers.formatUnits(
//             best.amountOut,
//             toToken.decimals
//           );

//         setEstimatedOutput(output);
//         setSelectedFee(best.fee);

//         /*
//          * Approximate price impact.
//          *
//          * We compare the requested quote with a
//          * very small quote for the same pair.
//          */
//         try {
//           const referenceAmount =
//             ethers.parseUnits(
//               "0.0001",
//               fromToken.decimals
//             );

//           const reference =
//             await quoter.quoteExactInputSingle.staticCall(
//               {
//                 tokenIn,
//                 tokenOut,
//                 amountIn: referenceAmount,
//                 fee: best.fee,
//                 sqrtPriceLimitX96: 0,
//               }
//             );

//           const referenceOut =
//             Number(
//               ethers.formatUnits(
//                 reference[0],
//                 toToken.decimals
//               )
//             );

//           const currentOut =
//             Number(output);

//           const inputNumber =
//             Number(inputAmount);

//           if (
//             referenceOut > 0 &&
//             inputNumber > 0
//           ) {
//             const referenceRate =
//               referenceOut / 0.0001;

//             const currentRate =
//               currentOut / inputNumber;

//             const impact =
//               Math.max(
//                 0,
//                 (1 -
//                   currentRate /
//                     referenceRate) *
//                   100
//               );

//             setPriceImpact(
//               impact.toFixed(2)
//             );
//           }
//         } catch {
//           setPriceImpact("0.00");
//         }
//       } catch (err) {
//         console.error("Quote error:", err);

//         setEstimatedOutput("");
//         setSelectedFee(null);

//         setError(
//           err?.shortMessage ||
//             err?.message ||
//             "Unable to get a swap quote."
//         );
//       } finally {
//         setLoadingQuote(false);
//       }
//     },
//     [fromToken, toToken]
//   );

  
//   useEffect(() => {
//     const timer = setTimeout(() => {
//       getQuote(amount);
//     }, 500);

//     return () => clearTimeout(timer);
//   }, [amount, getQuote]);

 
//   const minimumReceived = useMemo(() => {
//     if (!estimatedOutput) {
//       return "";
//     }

//     const output =
//       Number(estimatedOutput);

//     if (!Number.isFinite(output)) {
//       return "";
//     }

//     const minimum =
//       output *
//       (1 - Number(slippage) / 100);

//     return minimum.toFixed(
//       toToken.decimals > 6 ? 6 : toToken.decimals
//     );
//   }, [
//     estimatedOutput,
//     slippage,
//     toToken,
//   ]);

  
//   const switchTokens = () => {
//     const oldFrom = fromToken;

//     setFromToken(toToken);
//     setToToken(oldFrom);

//     setAmount("");
//     setEstimatedOutput("");
//     setSelectedFee(null);
//     setPriceImpact("0.00");
//     setError("");
//     setMessage("");
//     setTxHash("");
//   };
 
//   const selectFromToken = (token) => {
//     if (
//       token.symbol === toToken.symbol
//     ) {
//       setToToken(fromToken);
//     }

//     setFromToken(token);

//     setShowFromTokens(false);
//     setAmount("");
//     setEstimatedOutput("");
//     setSelectedFee(null);
//     setError("");
//     setMessage("");
//   };

  
//   const selectToToken = (token) => {
//     if (
//       token.symbol === fromToken.symbol
//     ) {
//       setFromToken(toToken);
//     }

//     setToToken(token);

//     setShowToTokens(false);
//     setAmount("");
//     setEstimatedOutput("");
//     setSelectedFee(null);
//     setError("");
//     setMessage("");
//   };

//  const approveTokenIfNeeded = async (
//     amountIn
//   ) => {
//     if (isNative(fromToken)) {
//       return;
//     }

//     const tokenContract =
//       new ethers.Contract(
//         fromToken.address,
//         ERC20_ABI,
//         signer
//       );

//     const allowance =
//       await tokenContract.allowance(
//         account,
//         SWAP_ROUTER
//       );

//     if (allowance >= amountIn) {
//       return;
//     }

//     setMessage(
//       `Approve ${fromToken.symbol} in MetaMask...`
//     );

//     const approvalTx =
//       await tokenContract.approve(
//         SWAP_ROUTER,
//         ethers.MaxUint256
//       );

//     await approvalTx.wait();

//     setMessage(
//       `${fromToken.symbol} approved.`
//     );
//   };

//   const executeSwap = async () => {
//     if (!signer) {
//       setError(
//         "Connect MetaMask before swapping."
//       );
//       return;
//     }

//     if (!amount || Number(amount) <= 0) {
//       setError(
//         "Enter an amount to swap."
//       );
//       return;
//     }

//     if (!estimatedOutput || !selectedFee) {
//       setError(
//         "Waiting for a valid Uniswap quote."
//       );
//       return;
//     }

//     if (
//       fromToken.symbol === toToken.symbol
//     ) {
//       setError(
//         "Choose two different tokens."
//       );
//       return;
//     }

//     setIsSwapping(true);
//     setError("");
//     setMessage("");
//     setTxHash("");

//     try {
//       const network =
//         await signer.provider.getNetwork();

//       if (
//         Number(network.chainId) !==
//         BASE_SEPOLIA_CHAIN_ID
//       ) {
//         throw new Error(
//           "Please switch MetaMask to Base Sepolia."
//         );
//       }

//       const amountIn =
//         ethers.parseUnits(
//           amount,
//           fromToken.decimals
//         );

//       const amountOutMinimum =
//         ethers.parseUnits(
//           minimumReceived,
//           toToken.decimals
//         );

  
//       const currentBalance =
//         await loadBalance(
//           fromToken,
//           account
//         );

//       if (
//         Number(currentBalance) <
//         Number(amount)
//       ) {
//         throw new Error(
//           `Insufficient ${fromToken.symbol} balance.`
//         );
//       }

    
//       await approveTokenIfNeeded(
//         amountIn
//       );

//       const router =
//         new ethers.Contract(
//           SWAP_ROUTER,
//           ROUTER_ABI,
//           signer
//         );

//       const tokenIn =
//         getRealTokenAddress(fromToken);

//       const tokenOut =
//         getRealTokenAddress(toToken);

      
//       if (
//         isNative(fromToken) &&
//         !isNative(toToken)
//       ) {
//         setMessage(
//           "Confirm the ETH swap in MetaMask..."
//         );

//         const tx =
//           await router.exactInputSingle(
//             {
//               tokenIn,
//               tokenOut,
//               fee: selectedFee,
//               recipient: account,
//               amountIn,
//               amountOutMinimum,
//               sqrtPriceLimitX96: 0,
//             },
//             {
//               value: amountIn,
//             }
//           );

//         setTxHash(tx.hash);
//         setMessage(
//           "Transaction submitted. Waiting for confirmation..."
//         );

//         await tx.wait();

//         setMessage(
//           "Swap completed successfully."
//         );
//       }

//       /*
//        * Case 2:
//        *
//        * ERC20 -> ERC20
//        */
//       else if (
//         !isNative(fromToken) &&
//         !isNative(toToken)
//       ) {
//         setMessage(
//           "Confirm the swap in MetaMask..."
//         );

//         const tx =
//           await router.exactInputSingle({
//             tokenIn,
//             tokenOut,
//             fee: selectedFee,
//             recipient: account,
//             amountIn,
//             amountOutMinimum,
//             sqrtPriceLimitX96: 0,
//           });

//         setTxHash(tx.hash);

//         setMessage(
//           "Transaction submitted. Waiting for confirmation..."
//         );

//         await tx.wait();

//         setMessage(
//           "Swap completed successfully."
//         );
//       }

    
//       else if (
//         !isNative(fromToken) &&
//         isNative(toToken)
//       ) {
//         const exactInputData =
//           router.interface.encodeFunctionData(
//             "exactInputSingle",
//             [
//               {
//                 tokenIn,
//                 tokenOut: WETH,
//                 fee: selectedFee,
//                 recipient: SWAP_ROUTER,
//                 amountIn,
//                 amountOutMinimum,
//                 sqrtPriceLimitX96: 0,
//               },
//             ]
//           );

//         const unwrapData =
//           router.interface.encodeFunctionData(
//             "unwrapWETH9",
//             [
//               amountOutMinimum,
//               account,
//             ]
//           );

//         setMessage(
//           "Confirm the ETH swap in MetaMask..."
//         );

//         const tx =
//           await router.multicall(
//             [
//               exactInputData,
//               unwrapData,
//             ]
//           );

//         setTxHash(tx.hash);

//         setMessage(
//           "Transaction submitted. Waiting for confirmation..."
//         );

//         await tx.wait();

//         setMessage(
//           "Swap completed successfully."
//         );
//       }

//       await refreshBalances();

//       setAmount("");
//       setEstimatedOutput("");
//       setSelectedFee(null);
//       setPriceImpact("0.00");
//     } catch (err) {
//       console.error("Swap failed:", err);

//       if (
//         err?.code ===
//         "ACTION_REJECTED"
//       ) {
//         setError(
//           "Transaction was rejected in MetaMask."
//         );
//       } else if (
//         err?.code ===
//         "INSUFFICIENT_FUNDS"
//       ) {
//         setError(
//           "Not enough ETH to pay for the transaction."
//         );
//       } else {
//         setError(
//           err?.shortMessage ||
//             err?.reason ||
//             err?.message ||
//             "Swap transaction failed."
//         );
//       }
//     } finally {
//       setIsSwapping(false);
//     }
//   };

//   return (
//     <div className="token-swap-page">
//       <div className="token-swap-card">

//         {/* HEADER */}

//         <div className="swap-header">
//           <div>
//             <h2>Token Swap</h2>
//             <p>
//               Swap tokens on Base Sepolia
//             </p>
//           </div>

//           {!isConnected ? (
//             <button
//               className="connect-small-btn"
//               onClick={connectWallet}
//             >
//               <FaWallet />
//               Connect
//             </button>
//           ) : (
//             <button
//               className="wallet-address"
//               onClick={disconnectWallet}
//             >
//               {formatAddress(account)}
//             </button>
//           )}
//         </div>

//         {/* NETWORK */}

//         <div className="network-badge">
//           <span className="network-dot"></span>

//           <span>
//             Base Sepolia
//           </span>

//           <span className="chain-id">
//             84532
//           </span>
//         </div>

//         {/* CONNECT WALLET */}

//         {!isConnected && (
//           <div className="wallet-box">
//             <FaWallet />

//             <div>
//               <strong>
//                 Connect your wallet
//               </strong>

//               <span>
//                 Connect MetaMask to execute
//                 real on-chain swaps.
//               </span>
//             </div>

//             <button
//               onClick={connectWallet}
//             >
//               Connect Wallet
//             </button>
//           </div>
//         )}

//         {/* FROM */}

//         <div className="token-input-box">
//           <div className="input-label-row">
//             <span>From</span>

//             <span>
//               Balance:{" "}
//               {formatAmount(
//                 fromBalance,
//                 6
//               )}
//             </span>
//           </div>

//           <div className="amount-row">
//             <input
//               type="number"
//               min="0"
//               value={amount}
//               onChange={(e) => {
//                 setAmount(
//                   e.target.value
//                 );

//                 setError("");
//                 setMessage("");
//                 setTxHash("");
//               }}
//               placeholder="0.0"
//             />

//             <div className="token-selector-wrapper">
//               <button
//                 className="token-selector"
//                 onClick={() =>
//                   setShowFromTokens(
//                     !showFromTokens
//                   )
//                 }
//               >
//                 <div className="token-icon">
//                   {fromToken.symbol.charAt(
//                     0
//                   )}
//                 </div>

//                 <div>
//                   <strong>
//                     {fromToken.symbol}
//                   </strong>

//                   <small>
//                     {fromToken.name}
//                   </small>
//                 </div>

//                 <span>⌄</span>
//               </button>

//               {showFromTokens && (
//                 <div className="token-dropdown">
//                   {TOKENS.map(
//                     (token) => (
//                       <button
//                         key={
//                           token.symbol
//                         }
//                         onClick={() =>
//                           selectFromToken(
//                             token
//                           )
//                         }
//                       >
//                         <div className="token-icon">
//                           {token.symbol.charAt(
//                             0
//                           )}
//                         </div>

//                         <div>
//                           <strong>
//                             {
//                               token.symbol
//                             }
//                           </strong>

//                           <small>
//                             {token.name}
//                           </small>
//                         </div>
//                       </button>
//                     )
//                   )}
//                 </div>
//               )}
//             </div>
//           </div>

//           <div className="usd-value">
//             {amount
//               ? `${amount} ${fromToken.symbol}`
//               : "Enter amount"}
//           </div>
//         </div>

//         {/* SWITCH */}

//         <div className="switch-container">
//           <button
//             className="switch-btn"
//             onClick={switchTokens}
//             title="Switch tokens"
//           >
//             <FaArrowDown />
//           </button>
//         </div>

//         {/* TO */}

//         <div className="token-input-box">
//           <div className="input-label-row">
//             <span>To</span>

//             <span>
//               Balance:{" "}
//               {formatAmount(
//                 toBalance,
//                 6
//               )}
//             </span>
//           </div>

//           <div className="amount-row">
//             <input
//               type="text"
//               readOnly
//               value={
//                 loadingQuote
//                   ? "Loading..."
//                   : estimatedOutput
//               }
//               placeholder="0.0"
//             />

//             <div className="token-selector-wrapper">
//               <button
//                 className="token-selector"
//                 onClick={() =>
//                   setShowToTokens(
//                     !showToTokens
//                   )
//                 }
//               >
//                 <div className="token-icon">
//                   {toToken.symbol.charAt(
//                     0
//                   )}
//                 </div>

//                 <div>
//                   <strong>
//                     {toToken.symbol}
//                   </strong>

//                   <small>
//                     {toToken.name}
//                   </small>
//                 </div>

//                 <span>⌄</span>
//               </button>

//               {showToTokens && (
//                 <div className="token-dropdown">
//                   {TOKENS.map(
//                     (token) => (
//                       <button
//                         key={
//                           token.symbol
//                         }
//                         onClick={() =>
//                           selectToToken(
//                             token
//                           )
//                         }
//                       >
//                         <div className="token-icon">
//                           {token.symbol.charAt(
//                             0
//                           )}
//                         </div>

//                         <div>
//                           <strong>
//                             {
//                               token.symbol
//                             }
//                           </strong>

//                           <small>
//                             {token.name}
//                           </small>
//                         </div>
//                       </button>
//                     )
//                   )}
//                 </div>
//               )}
//             </div>
//           </div>

//           <div className="usd-value">
//             {estimatedOutput
//               ? `Estimated ${toToken.symbol}`
//               : "Live Uniswap quote"}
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
//               {[0.5, 1, 2].map(
//                 (value) => (
//                   <button
//                     key={value}
//                     className={
//                       slippage === value
//                         ? "active"
//                         : ""
//                     }
//                     onClick={() =>
//                       setSlippage(
//                         value
//                       )
//                     }
//                   >
//                     {value}%
//                   </button>
//                 )
//               )}

//               <input
//                 type="number"
//                 min="0.1"
//                 max="50"
//                 step="0.1"
//                 value={slippage}
//                 onChange={(e) =>
//                   setSlippage(
//                     Number(
//                       e.target.value
//                     )
//                   )
//                 }
//               />

//               <span>%</span>
//             </div>
//           </div>
//         </div>

//         {/* DETAILS */}

//         <div className="swap-details">
//           <div>
//             <span>
//               <FaExchangeAlt />
//               Price Impact
//             </span>

//             <strong>
//               {priceImpact}%
//             </strong>
//           </div>

//           <div>
//             <span>
//               <FaInfoCircle />
//               Slippage
//             </span>

//             <strong>
//               {slippage}%
//             </strong>
//           </div>

//           <div>
//             <span>
//               <FaCheckCircle />
//               Minimum Received
//             </span>

//             <strong>
//               {minimumReceived
//                 ? `${formatAmount(
//                     minimumReceived,
//                     6
//                   )} ${
//                     toToken.symbol
//                   }`
//                 : `0 ${toToken.symbol}`}
//             </strong>
//           </div>

//           <div>
//             <span>
//               Uniswap Fee Tier
//             </span>

//             <strong>
//               {selectedFee
//                 ? `${(
//                     selectedFee /
//                     10000
//                   ).toFixed(2)}%`
//                 : "--"}
//             </strong>
//           </div>
//         </div>

//         {/* SWAP BUTTON */}

//         <button
//           className="swap-button"
//           onClick={executeSwap}
//           disabled={
//             !isConnected ||
//             !amount ||
//             Number(amount) <= 0 ||
//             !estimatedOutput ||
//             loadingQuote ||
//             isSwapping
//           }
//         >
//           {!isConnected
//             ? "Connect Wallet"
//             : isSwapping
//             ? "Confirming Swap..."
//             : loadingQuote
//             ? "Getting Quote..."
//             : `Swap ${fromToken.symbol} → ${toToken.symbol}`}
//         </button>

//         {/* MESSAGE */}

//         {message && (
//           <div className="success-message">
//             <FaCheckCircle />

//             <div>
//               <strong>
//                 {message}
//               </strong>

//                 <a
//                   href={`https://sepolia.basescan.org/tx/${txHash}`}
//                   target="_blank"
//                   rel="noreferrer"
//                 >
//                   View transaction on BaseScan
//                 </a>
//               )
//             </div>
//           </div>
//         )}

//         {/* ERROR */}

//         {error && (
//           <div className="error-message">
//             <FaInfoCircle />

//             <span>
//               {error}
//             </span>
//           </div>
//         )}

//         {/* TESTNET NOTE */}

//         {/* <div className="testnet-note">
//           <FaInfoCircle /> */}

//           {/* <span>
//             Real transactions are executed on
//             Base Sepolia through Uniswap V3.
//             Only use testnet funds.
//           </span> */}
//       </div>
//      </div>
//   );
// }

// export default TokenSwap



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

const CHAIN_ID = 84532;
const CHAIN_HEX = "0x14a34";
const RPC_URL = "https://sepolia.base.org";
const BASESCAN_URL = "https://sepolia.basescan.org";

const SWAP_ROUTER = "0x94cC0AaC535CCDB3C01d6787D6413C739ae12bc4";
const QUOTER = "0xC5290058841028F1614F3A6F0F5816cAd0df5E27";

const WETH = "0x4200000000000000000000000000000000000006";
const USDC = "0x036CbD53842c5426634e7929541eC2318f3dCF7e";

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

const ERC20_ABI = [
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

const getRpcProvider = () => new ethers.JsonRpcProvider(RPC_URL);

const isNative = (token) => token.address === "Native";

const getTokenAddress = (token) =>
  isNative(token) ? WETH : token.address;

const shortAddress = (address) => {
  if (!address) return "";
  return `${address.slice(0, 6)}...${address.slice(-4)}`;
};

const displayAmount = (value, decimals = 6) => {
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
};

const getErrorMessage = (error, fallback) =>
  error?.shortMessage ||
  error?.reason ||
  error?.message ||
  fallback;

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

  const connected = Boolean(account);

  const clearStatus = () => {
    setError("");
    setMessage("");
    setTxHash("");
  };

  const resetQuote = () => {
    setEstimatedOutput("");
    setSelectedFee(null);
    setPriceImpact("0.00");
  };

  const setWallet = useCallback(async () => {
    if (!window.ethereum) {
      throw new Error("Please install MetaMask first.");
    }

    const browserProvider = new ethers.BrowserProvider(window.ethereum);
    const walletSigner = await browserProvider.getSigner();
    const address = await walletSigner.getAddress();

    setProvider(browserProvider);
    setSigner(walletSigner);
    setAccount(address);

    return { browserProvider, walletSigner, address };
  }, []);

  const switchToBaseSepolia = async () => {
    const currentProvider = new ethers.BrowserProvider(window.ethereum);
    const network = await currentProvider.getNetwork();

    if (Number(network.chainId) === CHAIN_ID) {
      return;
    }

    try {
      await window.ethereum.request({
        method: "wallet_switchEthereumChain",
        params: [{ chainId: CHAIN_HEX }],
      });
    } catch (switchError) {
      if (switchError.code !== 4902) {
        throw switchError;
      }

      await window.ethereum.request({
        method: "wallet_addEthereumChain",
        params: [
          {
            chainId: CHAIN_HEX,
            chainName: "Base Sepolia",
            nativeCurrency: {
              name: "Ether",
              symbol: "ETH",
              decimals: 18,
            },
            rpcUrls: [RPC_URL],
            blockExplorerUrls: [BASESCAN_URL],
          },
        ],
      });
    }
  };

  const connectWallet = useCallback(async () => {
    try {
      setError("");
      setMessage("");

      if (!window.ethereum) {
        throw new Error("MetaMask is not installed.");
      }

      await new ethers.BrowserProvider(window.ethereum).send(
        "eth_requestAccounts",
        []
      );

      await switchToBaseSepolia();
      await setWallet();

      setMessage("Wallet connected successfully.");
    } catch (err) {
      console.error("Wallet connection failed:", err);
      setError(getErrorMessage(err, "Unable to connect wallet."));
    }
  }, [setWallet]);

  const disconnectWallet = () => {
    setAccount("");
    setSigner(null);
    setProvider(null);
    setFromBalance("0");
    setToBalance("0");
    resetQuote();
    clearStatus();
  };

  // Check whether MetaMask is already connected when the page opens.
  useEffect(() => {
    const checkWallet = async () => {
      if (!window.ethereum) return;

      try {
        const browserProvider = new ethers.BrowserProvider(window.ethereum);
        const accounts = await browserProvider.send("eth_accounts", []);

        if (!accounts.length) return;

        const network = await browserProvider.getNetwork();

        if (Number(network.chainId) !== CHAIN_ID) return;

        const walletSigner = await browserProvider.getSigner();
        const address = await walletSigner.getAddress();

        setProvider(browserProvider);
        setSigner(walletSigner);
        setAccount(address);
      } catch (err) {
        console.error("Wallet check failed:", err);
      }
    };

    checkWallet();
  }, []);

  // Keep the UI in sync when the user changes accounts or networks.
  useEffect(() => {
    if (!window.ethereum) return;

    const handleAccountsChanged = async (accounts) => {
      if (!accounts.length) {
        disconnectWallet();
        return;
      }

      try {
        const browserProvider = new ethers.BrowserProvider(window.ethereum);
        const walletSigner = await browserProvider.getSigner();

        setProvider(browserProvider);
        setSigner(walletSigner);
        setAccount(accounts[0]);
        clearStatus();
      } catch (err) {
        console.error("Account change failed:", err);
      }
    };

    const handleChainChanged = () => {
      setAccount("");
      setSigner(null);
      setProvider(null);
      setFromBalance("0");
      setToBalance("0");
      resetQuote();
      clearStatus();
    };

    window.ethereum.on("accountsChanged", handleAccountsChanged);
    window.ethereum.on("chainChanged", handleChainChanged);

    return () => {
      window.ethereum.removeListener(
        "accountsChanged",
        handleAccountsChanged
      );
      window.ethereum.removeListener("chainChanged", handleChainChanged);
    };
  }, []);

  const loadBalance = useCallback(async (token, walletAddress) => {
    if (!walletAddress) return "0";

    try {
      const readProvider = getRpcProvider();

      if (isNative(token)) {
        const balance = await readProvider.getBalance(walletAddress);
        return ethers.formatEther(balance);
      }

      const contract = new ethers.Contract(
        token.address,
        ERC20_ABI,
        readProvider
      );

      const balance = await contract.balanceOf(walletAddress);

      return ethers.formatUnits(balance, token.decimals);
    } catch (err) {
      console.error("Balance error:", err);
      return "0";
    }
  }, []);

  const refreshBalances = useCallback(async () => {
    if (!account) return;

    const [from, to] = await Promise.all([
      loadBalance(fromToken, account),
      loadBalance(toToken, account),
    ]);

    setFromBalance(from);
    setToBalance(to);
  }, [account, fromToken, toToken, loadBalance]);

  useEffect(() => {
    refreshBalances();
  }, [refreshBalances]);

  const getQuote = useCallback(
    async (inputAmount) => {
      if (!inputAmount || Number(inputAmount) <= 0) {
        resetQuote();
        return;
      }

      if (fromToken.symbol === toToken.symbol) {
        setEstimatedOutput(inputAmount);
        setSelectedFee(null);
        setPriceImpact("0.00");
        return;
      }

      setLoadingQuote(true);
      setError("");

      try {
        const quoter = new ethers.Contract(
          QUOTER,
          QUOTER_ABI,
          getRpcProvider()
        );

        const tokenIn = getTokenAddress(fromToken);
        const tokenOut = getTokenAddress(toToken);
        const amountIn = ethers.parseUnits(
          inputAmount,
          fromToken.decimals
        );

        const quotes = [];

        for (const fee of FEE_TIERS) {
          try {
            const result = await quoter.quoteExactInputSingle.staticCall({
              tokenIn,
              tokenOut,
              amountIn,
              fee,
              sqrtPriceLimitX96: 0,
            });

            if (result[0] > 0n) {
              quotes.push({
                fee,
                amountOut: result[0],
              });
            }
          } catch {
            // This fee tier may not have a usable pool.
          }
        }

        if (!quotes.length) {
          throw new Error(
            `No Uniswap V3 pool found for ${fromToken.symbol}/${toToken.symbol} on Base Sepolia.`
          );
        }

        const bestQuote = quotes.reduce((best, current) =>
          current.amountOut > best.amountOut ? current : best
        );

        const output = ethers.formatUnits(
          bestQuote.amountOut,
          toToken.decimals
        );

        setEstimatedOutput(output);
        setSelectedFee(bestQuote.fee);

        // A simple estimate of price impact using a small reference trade.
        try {
          const referenceAmount = ethers.parseUnits(
            "0.0001",
            fromToken.decimals
          );

          const referenceQuote =
            await quoter.quoteExactInputSingle.staticCall({
              tokenIn,
              tokenOut,
              amountIn: referenceAmount,
              fee: bestQuote.fee,
              sqrtPriceLimitX96: 0,
            });

          const referenceOutput = Number(
            ethers.formatUnits(
              referenceQuote[0],
              toToken.decimals
            )
          );

          const currentOutput = Number(output);
          const inputNumber = Number(inputAmount);

          if (referenceOutput > 0 && inputNumber > 0) {
            const referenceRate = referenceOutput / 0.0001;
            const currentRate = currentOutput / inputNumber;

            const impact = Math.max(
              0,
              (1 - currentRate / referenceRate) * 100
            );

            setPriceImpact(impact.toFixed(2));
          }
        } catch {
          setPriceImpact("0.00");
        }
      } catch (err) {
        console.error("Quote failed:", err);
        resetQuote();
        setError(getErrorMessage(err, "Unable to get a swap quote."));
      } finally {
        setLoadingQuote(false);
      }
    },
    [fromToken, toToken]
  );

  useEffect(() => {
    const timer = setTimeout(() => {
      getQuote(amount);
    }, 500);

    return () => clearTimeout(timer);
  }, [amount, getQuote]);

  const minimumReceived = useMemo(() => {
    if (!estimatedOutput) return "";

    const output = Number(estimatedOutput);

    if (!Number.isFinite(output)) return "";

    const minimum = output * (1 - Number(slippage) / 100);

    return minimum.toFixed(toToken.decimals > 6 ? 6 : toToken.decimals);
  }, [estimatedOutput, slippage, toToken]);

  const switchTokens = () => {
    setFromToken(toToken);
    setToToken(fromToken);
    setAmount("");
    resetQuote();
    clearStatus();
  };

  const selectFromToken = (token) => {
    if (token.symbol === toToken.symbol) {
      setToToken(fromToken);
    }

    setFromToken(token);
    setShowFromTokens(false);
    setAmount("");
    resetQuote();
    clearStatus();
  };

  const selectToToken = (token) => {
    if (token.symbol === fromToken.symbol) {
      setFromToken(toToken);
    }

    setToToken(token);
    setShowToTokens(false);
    setAmount("");
    resetQuote();
    clearStatus();
  };

  const approveIfNeeded = async (amountIn) => {
    if (isNative(fromToken)) return;

    const tokenContract = new ethers.Contract(
      fromToken.address,
      ERC20_ABI,
      signer
    );

    const allowance = await tokenContract.allowance(
      account,
      SWAP_ROUTER
    );

    if (allowance >= amountIn) return;

    setMessage(`Approve ${fromToken.symbol} in MetaMask...`);

    const approvalTx = await tokenContract.approve(
      SWAP_ROUTER,
      ethers.MaxUint256
    );

    await approvalTx.wait();

    setMessage(`${fromToken.symbol} approved.`);
  };

  const executeSwap = async () => {
    if (!signer) {
      setError("Connect MetaMask before swapping.");
      return;
    }

    if (!amount || Number(amount) <= 0) {
      setError("Enter an amount to swap.");
      return;
    }

    if (!estimatedOutput || selectedFee === null) {
      setError("Waiting for a valid Uniswap quote.");
      return;
    }

    if (fromToken.symbol === toToken.symbol) {
      setError("Choose two different tokens.");
      return;
    }

    setIsSwapping(true);
    clearStatus();

    try {
      const network = await signer.provider.getNetwork();

      if (Number(network.chainId) !== CHAIN_ID) {
        throw new Error("Please switch MetaMask to Base Sepolia.");
      }

      const amountIn = ethers.parseUnits(
        amount,
        fromToken.decimals
      );

      const amountOutMinimum = ethers.parseUnits(
        minimumReceived,
        toToken.decimals
      );

      const balance = await loadBalance(fromToken, account);

      if (Number(balance) < Number(amount)) {
        throw new Error(`Insufficient ${fromToken.symbol} balance.`);
      }

      await approveIfNeeded(amountIn);

      const router = new ethers.Contract(
        SWAP_ROUTER,
        ROUTER_ABI,
        signer
      );

      const tokenIn = getTokenAddress(fromToken);
      const tokenOut = getTokenAddress(toToken);

      let tx;

      // ETH -> ERC20
      if (isNative(fromToken) && !isNative(toToken)) {
        setMessage("Confirm the ETH swap in MetaMask...");

        tx = await router.exactInputSingle(
          {
            tokenIn,
            tokenOut,
            fee: selectedFee,
            recipient: account,
            amountIn,
            amountOutMinimum,
            sqrtPriceLimitX96: 0,
          },
          { value: amountIn }
        );
      }

      // ERC20 -> ERC20
      else if (!isNative(fromToken) && !isNative(toToken)) {
        setMessage("Confirm the swap in MetaMask...");

        tx = await router.exactInputSingle({
          tokenIn,
          tokenOut,
          fee: selectedFee,
          recipient: account,
          amountIn,
          amountOutMinimum,
          sqrtPriceLimitX96: 0,
        });
      }

      // ERC20 -> ETH
      else {
        const swapData = router.interface.encodeFunctionData(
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

        const unwrapData = router.interface.encodeFunctionData(
          "unwrapWETH9",
          [amountOutMinimum, account]
        );

        setMessage("Confirm the ETH swap in MetaMask...");

        tx = await router.multicall([
          swapData,
          unwrapData,
        ]);
      }

      setTxHash(tx.hash);
      setMessage("Transaction submitted. Waiting for confirmation...");

      await tx.wait();

      setMessage("Swap completed successfully.");

      await refreshBalances();

      setAmount("");
      resetQuote();
    } catch (err) {
      console.error("Swap failed:", err);

      if (err?.code === "ACTION_REJECTED") {
        setError("Transaction was rejected in MetaMask.");
      } else if (err?.code === "INSUFFICIENT_FUNDS") {
        setError("Not enough ETH to pay the transaction fee.");
      } else {
        setError(
          getErrorMessage(err, "Swap transaction failed.")
        );
      }
    } finally {
      setIsSwapping(false);
    }
  };

  return (
    <div className="token-swap-page">
      <div className="token-swap-card">
        <div className="swap-header">
          <div>
            <h2>Token Swap</h2>
            <p>Swap tokens on Base Sepolia</p>
          </div>

          {!connected ? (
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
              {shortAddress(account)}
            </button>
          )}
        </div>

        <div className="network-badge">
          <span className="network-dot" />
          <span>Base Sepolia</span>
          <span className="chain-id">{CHAIN_ID}</span>
        </div>

        {!connected && (
          <div className="wallet-box">
            <FaWallet />

            <div>
              <strong>Connect your wallet</strong>
              <span>
                Connect MetaMask to execute real on-chain swaps.
              </span>
            </div>

            <button onClick={connectWallet}>
              Connect Wallet
            </button>
          </div>
        )}

        <TokenInput
          label="From"
          token={fromToken}
          balance={fromBalance}
          amount={amount}
          onAmountChange={(value) => {
            setAmount(value);
            clearStatus();
          }}
          open={showFromTokens}
          onToggle={() => setShowFromTokens(!showFromTokens)}
          onSelect={selectFromToken}
          readOnly={false}
          bottomText={amount ? `${amount} ${fromToken.symbol}` : "Enter amount"}
        />

        <div className="switch-container">
          <button
            className="switch-btn"
            onClick={switchTokens}
            title="Switch tokens"
          >
            <FaArrowDown />
          </button>
        </div>

        <TokenInput
          label="To"
          token={toToken}
          balance={toBalance}
          amount={loadingQuote ? "Loading..." : estimatedOutput}
          open={showToTokens}
          onToggle={() => setShowToTokens(!showToTokens)}
          onSelect={selectToToken}
          readOnly
          bottomText={
            estimatedOutput
              ? `Estimated ${toToken.symbol}`
              : "Live Uniswap quote"
          }
        />

        <div className="settings-section">
          <div className="setting-row">
            <div className="setting-title">
              <span>Slippage</span>
              <FaInfoCircle />
            </div>

            <div className="slippage-options">
              {[0.5, 1, 2].map((value) => (
                <button
                  key={value}
                  className={slippage === value ? "active" : ""}
                  onClick={() => setSlippage(value)}
                >
                  {value}%
                </button>
              ))}

              <input
                type="number"
                min="0.1"
                max="50"
                step="0.1"
                value={slippage}
                onChange={(event) =>
                  setSlippage(Number(event.target.value))
                }
              />

              <span>%</span>
            </div>
          </div>
        </div>

        <div className="swap-details">
          <div>
            <span>
              <FaExchangeAlt />
              Price Impact
            </span>
            <strong>{priceImpact}%</strong>
          </div>

          <div>
            <span>
              <FaInfoCircle />
              Slippage
            </span>
            <strong>{slippage}%</strong>
          </div>

          <div>
            <span>
              <FaCheckCircle />
              Minimum Received
            </span>
            <strong>
              {minimumReceived
                ? `${displayAmount(minimumReceived)} ${toToken.symbol}`
                : `0 ${toToken.symbol}`}
            </strong>
          </div>

          <div>
            <span>Uniswap Fee Tier</span>
            <strong>
              {selectedFee !== null
                ? `${(selectedFee / 10000).toFixed(2)}%`
                : "--"}
            </strong>
          </div>
        </div>

        <button
          className="swap-button"
          onClick={executeSwap}
          disabled={
            !connected ||
            !amount ||
            Number(amount) <= 0 ||
            !estimatedOutput ||
            loadingQuote ||
            isSwapping
          }
        >
          {!connected
            ? "Connect Wallet"
            : isSwapping
            ? "Confirming Swap..."
            : loadingQuote
            ? "Getting Quote..."
            : `Swap ${fromToken.symbol} → ${toToken.symbol}`}
        </button>

        {message && (
          <div className="success-message">
            <FaCheckCircle />

            <div>
              <strong>{message}</strong>

              {txHash && (
                <a
                  href={`${BASESCAN_URL}/tx/${txHash}`}
                  target="_blank"
                  rel="noreferrer"
                >
                  View transaction on BaseScan
                </a>
              )}
            </div>
          </div>
        )}

        {error && (
          <div className="error-message">
            <FaInfoCircle />
            <span>{error}</span>
          </div>
        )}
      </div>
    </div>
  );
}

function TokenInput({
  label,
  token,
  balance,
  amount,
  onAmountChange,
  open,
  onToggle,
  onSelect,
  readOnly,
  bottomText,
}) {
  return (
    <div className="token-input-box">
      <div className="input-label-row">
        <span>{label}</span>
        <span>Balance: {displayAmount(balance)}</span>
      </div>

      <div className="amount-row">
        <input
          type={readOnly ? "text" : "number"}
          min={readOnly ? undefined : "0"}
          value={amount}
          onChange={
            readOnly ? undefined : (event) => onAmountChange(event.target.value)
          }
          readOnly={readOnly}
          placeholder="0.0"
        />

        <div className="token-selector-wrapper">
          <button
            className="token-selector"
            onClick={onToggle}
            type="button"
          >
            <div className="token-icon">
              {token.symbol.charAt(0)}
            </div>

            <div>
              <strong>{token.symbol}</strong>
              <small>{token.name}</small>
            </div>

            <span>⌄</span>
          </button>

          {open && (
            <div className="token-dropdown">
              {TOKENS.map((item) => (
                <button
                  key={item.symbol}
                  type="button"
                  onClick={() => onSelect(item)}
                >
                  <div className="token-icon">
                    {item.symbol.charAt(0)}
                  </div>

                  <div>
                    <strong>{item.symbol}</strong>
                    <small>{item.name}</small>
                  </div>
                </button>
              ))}
            </div>
          )}
        </div>
      </div>

      <div className="usd-value">{bottomText}</div>
    </div>
  );
}

export default TokenSwap;







