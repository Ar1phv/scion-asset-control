/**
 * Single source of truth for product facts shown on the site.
 * Everything marked "live" is verified against scion.digital (guide, FAQ,
 * terms, privacy policy). Anything unreleased carries a non-live status.
 */

export const LINKS = {
  chromeStore:
    "https://chromewebstore.google.com/detail/scion-wallet-beta-version/fnfeghdngidnjkejnggfalnaaiojjmem",
  linkedin: "https://www.linkedin.com/company/scion00/",
  x: "https://x.com/ScionWallet",
  supportEmail: "support@scion.digital",
} as const;

export type Status = "live" | "development" | "planned" | "proposed";

export const STATUS_LABEL: Record<Status, string> = {
  live: "Available",
  development: "In development",
  planned: "Coming soon",
  proposed: "Proposed",
};

export const MAINNETS = [
  { name: "Ethereum", full: "Ethereum Mainnet", type: "EVM", currency: "ETH", code: "ETH" },
  { name: "Polygon", full: "Polygon Mainnet", type: "EVM", currency: "POL", code: "POL" },
  { name: "BNB Smart Chain", full: "BNB Smart Chain", type: "EVM", currency: "BNB", code: "BNB" },
  { name: "Avalanche", full: "Avalanche C-Chain", type: "EVM", currency: "AVAX", code: "AVAX" },
  { name: "Tron", full: "Tron Mainnet", type: "TVM", currency: "TRX", code: "TRX" },
] as const;

export const TESTNETS = [
  { name: "Sepolia", pairs: "Ethereum", type: "EVM", currency: "ETH" },
  { name: "Amoy", pairs: "Polygon", type: "EVM", currency: "POL" },
  { name: "Tron Shasta", pairs: "Tron", type: "TVM", currency: "TRX" },
] as const;

/** Stablecoins the current site lists (as accepted for subscription payment). */
export const LISTED_STABLECOINS = [
  { symbol: "USDC", network: "Ethereum" },
  { symbol: "USDT", network: "Ethereum" },
  { symbol: "DAI", network: "Ethereum" },
  { symbol: "USDC", network: "Polygon" },
  { symbol: "USDT", network: "Polygon" },
  { symbol: "BUSD", network: "BNB Smart Chain" },
] as const;

/** TransactionReversalContract deployments, as published in the Terms of Service. */
export const CONTRACTS = [
  {
    network: "Ethereum Mainnet",
    address: "0x04Fb93C7830251169E60Efc0C2057D9925eB2f7F",
    explorer: "etherscan.io",
    url: "https://etherscan.io/address/0x04fb93c7830251169e60efc0c2057d9925eb2f7f",
  },
  {
    network: "BNB Smart Chain",
    address: "0x04Fb93C7830251169E60Efc0C2057D9925eB2f7F",
    explorer: "bscscan.com",
    url: "https://bscscan.com/address/0x04fb93c7830251169e60efc0c2057d9925eb2f7f",
  },
  {
    network: "Avalanche C-Chain",
    address: "0x04Fb93C7830251169E60Efc0C2057D9925eB2f7F",
    explorer: "snowtrace.io",
    url: "https://snowtrace.io/address/0x04Fb93C7830251169E60Efc0C2057D9925eB2f7F",
  },
  {
    network: "Polygon Mainnet",
    address: "0x64d027a2498b1fe74398e41ca23e67295d39e723",
    explorer: "polygonscan.com",
    url: "https://polygonscan.com/address/0x64d027a2498b1fe74398e41ca23e67295d39e723",
  },
  {
    network: "Tron Mainnet",
    address: "TRAnt9Zzcv4TeQ7mVSKxQ4hGnMnEKPtY7Q",
    explorer: "tronscan.org",
    url: "https://tronscan.org/contract/TRAnt9Zzcv4TeQ7mVSKxQ4hGnMnEKPtY7Q/code",
  },
] as const;

export const ROADMAP: { title: string; body: string; status: Status }[] = [
  {
    title: "Unified portfolio",
    body: "One view of balances across every supported network, instead of switching network by network.",
    status: "development",
  },
  {
    title: "Curated major-token support",
    body: "A reviewed set of major tokens available by default on each network, alongside custom imports.",
    status: "proposed",
  },
  {
    title: "Network expansion",
    body: "Additional networks beyond today's five mainnets. Networks will be named here once they are released.",
    status: "planned",
  },
  {
    title: "Mobile application",
    body: "A mobile wallet is under development. It is not available to download yet.",
    status: "development",
  },
];

export const SHIELD_CAPABILITIES = [
  "Screening of outgoing transactions",
  "Malicious recipient detection",
  "Address intelligence",
  "Transaction simulation",
  "Contract interaction analysis",
  "Approval inspection",
  "Risk-based transaction warnings",
  "Blocking of confirmed critical threats",
] as const;

export type Faq = { q: string; a: string; tbc?: boolean };

/** Transaction screening (Fraud Control / Security Shield) release state. */
export const SCREENING_STATUS: Status = "development";

export const CORE_FAQ: Faq[] = [
  {
    q: "What is Scion?",
    a: "Scion Wallet is a non-custodial, multi-chain digital asset wallet delivered as a Chrome browser extension. It offers two transfer modes — Normal (held by a smart contract for 24 hours) and Secure (instant, verified by an emailed one-time code) — across Ethereum, Polygon, BNB Smart Chain, Avalanche and Tron. The product is currently in beta.",
  },
  {
    q: "Is Scion custodial?",
    a: "No. Private keys and seed phrases are generated inside the extension, encrypted, and stored only on your device. Scion has no copy and cannot access them. During a Normal Transfer, funds are held by a public smart contract — not by Scion — until they are released, cancelled or sped up.",
  },
  {
    q: "Which networks are supported?",
    a: "Five mainnets: Ethereum, Polygon, BNB Smart Chain, Avalanche C-Chain and Tron. Three testnets are available for practice: Sepolia, Amoy and Tron Shasta. You can also add custom EVM and TVM networks by providing an RPC URL.",
  },
  {
    q: "Which tokens are supported?",
    a: "Each network's native currency (ETH, POL, BNB, AVAX, TRX), plus ERC-20 tokens on EVM networks and TRC-20 tokens on Tron, which you import by contract address. Subscription payments on scion.digital are accepted in USDC, USDT, DAI and BUSD. A curated default list of major tokens is proposed but not yet released.",
  },
  {
    q: "What is Normal Transfer?",
    a: "A Normal Transfer sends your funds to Scion's TransactionReversalContract instead of directly to the recipient. The contract holds them for 24 hours. During that window you can cancel and get the funds back, or speed up and release them immediately. If you do nothing, the funds are released to the recipient automatically when the hold ends.",
  },
  {
    q: "What is Secure Transfer?",
    a: "A Secure Transfer is a direct on-chain transfer with one extra step: you verify a one-time code sent to your registered email before the extension signs and broadcasts the transaction. There is no hold period and no smart contract intermediary. Once confirmed on-chain it cannot be reversed.",
  },
  {
    q: "How does the 24-hour window work?",
    a: "The window only applies to Normal Transfers, and only while the funds are still held by the contract. Cancel before it expires and the transfer amount and smart contract fee are returned to you. Speed up (with an emailed code, at least one minute after sending) to release immediately. After release, the transfer is final like any other blockchain transaction. Network gas fees are consumed by the blockchain and are never refunded.",
  },
  {
    q: "How are private keys handled?",
    a: "Keys are encrypted on your device with AES-256-GCM, using a key derived from your wallet password with PBKDF2 (SHA-256, 600,000 iterations). All cryptographic operations run inside the extension's isolated service worker. Keys are never transmitted to any server. If you lose both your wallet password and your seed phrase, the wallet cannot be recovered — by you or by Scion.",
  },
  {
    q: "Is a mobile application available?",
    a: "Not yet. Scion Wallet is currently available as a Chrome extension only. A mobile application is under development and is not available to download.",
  },
  {
    q: "What security features are available?",
    a: "Available today: non-custodial local key storage, AES-256-GCM vault encryption, emailed one-time codes for every login and for Secure Transfers, a 24-hour cancel window on Normal Transfers, configurable auto-lock (15 minutes by default), and publicly verified smart contracts. Advanced Fraud Control and Security Shield — including recipient screening and risk warnings — are in development and not yet available. No wallet can guarantee protection against scams, exploits or loss.",
  },
  {
    q: "How can users contact support?",
    a: "Email support@scion.digital. The team states a response time of within 24 hours. Support can help with account, subscription and platform questions; they have no access to wallets, keys or transaction history, and will never ask for your seed phrase.",
  },
];

export const MORE_FAQ: Faq[] = [
  {
    q: "Do I need an account and subscription to use the wallet?",
    a: "Yes. You register on scion.digital, and the extension checks for an active subscription before enabling wallet transaction features. Access comes either from your own organisation account's subscription or from an organisation that has invited you.",
  },
  {
    q: "Can the recipient access funds during the 24-hour hold?",
    a: "No. The funds are held by the smart contract. The recipient receives them when the hold ends and the release is executed, or earlier if you choose to speed up.",
  },
  {
    q: "Are gas fees refunded if I cancel?",
    a: "No. The network gas fee paid when you start the transfer is consumed by the blockchain and is non-refundable whether you cancel, speed up or let the transfer complete.",
  },
  {
    q: "Do I need a code for every Secure Transfer?",
    a: "Not necessarily. After you verify a code, further Secure Transfers within a session window (60 minutes by default) proceed without a new code. You can change the duration in the extension's Advanced Settings.",
  },
  {
    q: "What data does Scion collect?",
    a: "Your name and email address, organisation verification documents for enterprise accounts, and the wallet address you connect to pay for a subscription. Scion does not store private keys, seed phrases, in-extension wallet addresses, transaction history or balances. Normal Transfer scheduling metadata is processed anonymously.",
  },
  {
    q: "Can an enterprise admin see my wallet activity?",
    a: "No. Enterprise admins can see user names, email addresses, invitation status and account status. They have no access to wallet addresses, private keys or transaction history.",
  },
  {
    q: "Where is Scion available?",
    a: "Worldwide, except Russia, Russian-occupied territories of Ukraine, Iran, Iraq, North Korea, Nigeria and Australia. You are responsible for complying with your local laws and regulations.",
  },
  {
    q: "What happens if I uninstall the extension?",
    a: "All locally stored wallet data, including the encrypted vault, is permanently deleted from your device. Scion keeps no backup. Always back up your seed phrase before uninstalling.",
  },
];

export const HOME_FAQ: Faq[] = [
  {
    q: "What is Scion?",
    a: "Scion is building security infrastructure for crypto wallets: a layer that screens a transaction before you approve it. Today Scion offers a non-custodial, multi-chain wallet as a Chrome extension, currently in beta. Transaction screening is in development and will reach waitlist members first.",
  },
  {
    q: "How does Scion protect my wallet?",
    a: "Available today in the Scion Wallet extension: keys that stay encrypted on your device, emailed one-time codes, and a Normal Transfer mode that holds funds in a smart contract for 24 hours so you can cancel before release. In development: screening of outgoing transactions, threat detection and risk warnings. No wallet can guarantee protection against every scam, exploit or loss.",
  },
  {
    q: "Can Scion reverse a blockchain transaction?",
    a: "No. Once a transaction is confirmed on a blockchain it is final, and neither Scion nor anyone else can reverse it. The undo button is about prevention: catching a dangerous transaction before it is signed. Separately, a Normal Transfer in the Scion Wallet can be cancelled during its 24-hour hold, because the funds have not yet been released to the recipient.",
  },
  {
    q: "Does Scion screen transactions before execution?",
    a: "That is what Scion is building. Screening before execution is in development and is not available in the product today. Join the waitlist to be told when early access opens.",
  },
  {
    q: "What is Security Shield?",
    a: "Security Shield is Scion's planned advanced protection offering, intended to add deeper transaction analysis on top of essential protection. Its exact features, pricing and release date have not been published.",
    tbc: true,
  },
  {
    q: "Is essential protection free?",
    a: "Essential protection is intended to remain free. What it will include at launch has not been finalised.",
    tbc: true,
  },
  {
    q: "Which networks will Scion support?",
    a: "The Scion Wallet currently supports Ethereum, Polygon, BNB Smart Chain, Avalanche and Tron. Which networks transaction screening will cover at launch has not been announced.",
    tbc: true,
  },
  {
    q: "How do I get early access?",
    a: "Join the waitlist with your email address. A wallet address is optional. Waitlist members will be contacted by email when early access opens. A date has not been set.",
    tbc: true,
  },
];
