/** Rich text block inside the long-form product body (below the CTA). */
export type ProductContentBlock =
  | { type: 'p'; text: string }
  | { type: 'h2'; id: string; text: string };

/** One public product detail (matches bradeac.dev-style `/products/[slug]`). */
export type ProductDetailRecord = {
  slug: string;
  name: string;
  tagline: string;
  metaDescription: string;
  pricingLine?: string | undefined;
  features: readonly string[];
  /** Omit when the product is retired and there is no canonical public URL. */
  ctaUrl?: string | undefined;
  ctaLabel?: string | undefined;
  content: readonly ProductContentBlock[];
};

const productDetails: readonly ProductDetailRecord[] = [
  {
    slug: 'mycloudwallet',
    name: 'My Cloud Wallet',
    tagline:
      'Official custodial wallet for the WAX blockchain—tokens, NFTs, and dApps in one place.',
    metaDescription:
      'Create a WAX account in seconds with social login, manage WAXP and NFTs, and connect to WAX games and dApps from your browser.',
    pricingLine: 'Free to use — standard WAX network fees apply',
    features: [
      'Sign up with Google, Apple, or email in seconds',
      'Hold WAXP, NFTs, and collectibles in one wallet',
      'Connect to WAX games and decentralized apps in the browser',
      'Optional soft claim or hard claim for key ownership (per WAX docs)',
      'Security options including two-factor authentication',
      'Cross-platform access via desktop and mobile web',
    ],
    ctaUrl: 'https://www.mycloudwallet.com/',
    ctaLabel: 'Open My Cloud Wallet',
    content: [
      {
        type: 'p',
        text: 'My Cloud Wallet is the primary wallet experience for the WAX ecosystem. It lowers the barrier to on-chain gaming and collecting: you get an account quickly, your assets stay organized, and you can jump into dApps without running a full node yourself.',
      },
      { type: 'h2', id: 'how-it-works', text: 'How it works' },
      {
        type: 'p',
        text: 'You register at mycloudwallet.com, sign in with your chosen provider, then use the same session to send WAXP, view NFTs, and approve actions in WAX-compatible sites. The interface is tuned for browsers so you can move between marketplaces and games without installing chain-specific desktop software.',
      },
      {
        type: 'h2',
        id: 'ownership-and-security',
        text: 'Ownership and security',
      },
      {
        type: 'p',
        text: 'By default the service is custodial: keys are managed for you for convenience. WAX documentation describes soft claim (add your own keys while staying in the ecosystem) and hard claim (take full key control and self-custody). If you hard-claim, protect your keys—recovery is your responsibility. Review the official WAX guides and enable 2FA when available.',
      },
      {
        type: 'p',
        text: 'Sources: wax.io documentation on My Cloud Wallet, mycloudwallet.com.',
      },
    ],
  },
  {
    slug: 'wax-bridge',
    name: 'WAX NFT & Token Bridge',
    tagline:
      'Cross-chain NFT and token transfers for the WAX ecosystem—powered by Cloud Wallet.',
    metaDescription:
      'Bridge WAX NFTs and tokens across supported chains with My Cloud Wallet and EVM wallets.',
    pricingLine: 'Pricing and fees as shown in the bridge UI',
    features: [
      'Move NFTs and fungible tokens between WAX and supported EVM networks',
      'Connect with My Cloud Wallet and wallets such as MetaMask via WalletConnect',
      'Choose source and destination chains, review a summary, then claim on the target chain',
      'NFT collections may require the collection owner to enable bridging first',
      'Built as part of the My Cloud Wallet / WAX interoperability stack',
    ],
    ctaUrl: 'https://bridge.mycloudwallet.com/',
    ctaLabel: 'Open bridge',
    content: [
      {
        type: 'p',
        text: 'The WAX NFT & Token Bridge is the dedicated entry point for taking WAX assets across supported networks and bringing compatible assets back into WAX. It pairs browser-based Cloud Wallet flows with standard EVM wallet connections so you are not locked into a single client.',
      },
      { type: 'h2', id: 'how-it-works', text: 'How it works' },
      {
        type: 'p',
        text: 'Open the bridge, connect the wallets the UI asks for, then pick whether you are moving NFTs or tokens. Select the source chain, the destination chain, and the asset; confirm the summary; complete any claim step on the destination network. Exact screens and supported routes are maintained on the live site—always verify amounts, addresses, and network names before signing.',
      },
      {
        type: 'h2',
        id: 'creators-and-collections',
        text: 'Creators and collections',
      },
      {
        type: 'p',
        text: 'For some NFTs, the collection owner must opt in or configure bridging before holders can move items off-chain or receive them from elsewhere. If a collection does not appear as expected, check official WAX or project documentation and the bridge’s own prompts.',
      },
      {
        type: 'p',
        text: 'Sources: bridge.mycloudwallet.com, WAX ecosystem announcements and docs.',
      },
    ],
  },
  {
    slug: 'miss-blockcharm',
    name: 'Miss Blockcharm',
    tagline:
      'On-chain audience voting for Miss Charm 2023—MBC tokens, NFT tiers, and wallet-powered ballots (campaign concluded).',
    metaDescription:
      'How Miss Charm’s blockchain voting worked: Fizen, MetaMask, MBC tokens, and NFT purchases—archival overview via Tuổi Trẻ.',
    pricingLine: 'Concluded · Miss Charm 2023',
    features: [
      'Fan votes cast with MBC Token through Fizen or MetaMask',
      'Free path: social “airdrop” tasks, then submit a wallet for 1 MBC (1 vote)',
      'Paid path: official contest NFTs from about $2 to $5,000 USD, granting about 4–10,000 MBC depending on tier',
      'Per-contestant NFT collections split across five tiers (as described in 2023 coverage)',
      'Top-voted candidate earned the Miss Blockcharm title and a Top 10 finals spot',
      'Pioneering pageant use of Web3 for engagement; voting period has ended',
    ],
    ctaUrl:
      'https://tuoitre.vn/binh-chon-cho-thi-sinh-miss-charm-the-nao-20230206174307473.htm',
    ctaLabel: 'Tuổi Trẻ article',
    content: [
      {
        type: 'p',
        text: 'Miss Blockcharm was the blockchain-powered audience vote around Miss Charm 2023 in Vietnam. Alongside the main competition, supporters could back delegates using crypto wallets and voting tokens—one of the ways the pageant promoted Web3 literacy. The voting program is no longer active; this page summarizes how it worked based on contemporaneous press.',
      },
      { type: 'h2', id: 'how-it-worked', text: 'How it worked' },
      {
        type: 'p',
        text: 'Step 1 — Install a supported wallet (Fizen or MetaMask on mobile) to hold MBC Token and any Miss Charm NFTs. Step 2 — Obtain MBC either by completing free promotional tasks and submitting your wallet address for one token per instructions, or by purchasing official Miss Charm NFTs that bundled larger MBC allocations. Step 3 — Open the voting website, connect the same wallet, and spend MBC to vote for a favorite contestant.',
      },
      {
        type: 'h2',
        id: 'context',
        text: 'Context',
      },
      {
        type: 'p',
        text: 'Coverage at the time positioned Miss Charm as an international pageant owned from Vietnam, mixing culture and tech—including metaverse and blockchain hooks. Rankings shifted often during the airdrop-heavy phase. Do not treat prices, token mechanics, or live URLs from 2023 as current; rely on organizers for any revival.',
      },
      {
        type: 'p',
        text: 'Source: Tuổi Trẻ Online, 6 Feb 2023 — “Bình chọn cho thí sinh Miss Charm thế nào?”',
      },
    ],
  },
  {
    slug: 'gacha-packs',
    name: 'GACHA',
    tagline:
      'Digital pack pulls and live gacha-style drops—open packs, chase rares, and follow official channels for schedules.',
    metaDescription:
      'GACHA pack play at pull.gacha.game: blind-pack collecting experience with live pulls; pricing and promos on the official site.',
    pricingLine: 'Pack prices and checkout on pull.gacha.game',
    features: [
      'Browse and open packs from the dedicated Packs play area',
      'Built around the “pull” loop—surprise odds, set chasing, grail hunting',
      'Live pulls and pack drops—timing and inventory updated on the product',
      'Community and winner updates often shared via official social accounts',
      'Check the site for eligibility, regions, wallet connection, and redemption rules',
    ],
    ctaUrl: 'https://pull.gacha.game/play/packs',
    ctaLabel: 'Open packs',
    content: [
      {
        type: 'p',
        text: 'GACHA (pull.gacha.game) is a collectible-forward experience where you buy and reveal digital packs instead of static storefront pages. The packs surface is where current SKUs, live inventory, and pull tooling live—always confirm checkout currency, fees, and delivery of items on-chain or off-chain using the latest UI copy.',
      },
      { type: 'h2', id: 'how-it-works', text: 'How it works' },
      {
        type: 'p',
        text: 'Start at the Packs view, pick a product line you want to roll, then follow the wallet or account steps the app requests. After payment clears, open packs in-session so outcomes stay tied to your profile or wallet. If something offers redemptions, shipping, or secondary trading, those flows are defined in-product—screens override any summary here.',
      },
      {
        type: 'h2',
        id: 'before-you-play',
        text: 'Before you play',
      },
      {
        type: 'p',
        text: 'Gacha mechanics can be spendy; set a budget, read drop notes, and watch for limited-time raffles or bonus draws the team schedules (see official posts such as the project X account for timing). Sources: pull.gacha.game, pull.gacha.game/play/packs.',
      },
    ],
  },
  {
    slug: 'pokemon-auction',
    name: 'Pokemon Auction',
    tagline:
      'Peer-to-peer marketplace for Pokémon cards—bids, asks, offers, chat, and listings (project concluded).',
    metaDescription:
      'Archival overview of Pokemon Auction: P2P trading, bidding, offers, in-app chat, and card listings—no live deployment.',
    pricingLine: 'Concluded — no active marketplace',
    features: [
      'List Pokémon cards for sale with discoverable catalog-style listings',
      'Place bids and post asks; negotiate with structured offers',
      'Accept or reject offers inside the trading flow',
      'In-product chat between counterparties to align on condition and shipping',
      'Peer-to-peer trades without a traditional auction-house clerk in the loop',
      'Service has been shut down; this page documents scope only',
    ],
    content: [
      {
        type: 'p',
        text: 'Pokemon Auction was built as a collector-to-collector venue: sellers published inventory, buyers expressed interest through bids and offers, and both sides could talk in chat before locking a deal. The intent was to mirror familiar card-market mechanics—offers, counter-offers, acceptance—with tooling tuned for Pokémon TCG inventory rather than generic classifieds.',
      },
      { type: 'h2', id: 'how-it-worked', text: 'How it worked' },
      {
        type: 'p',
        text: 'A typical path started with a listing (card, condition notes, photos where supported). Buyers could bid auction-style or send an offer; sellers saw asks in a dashboard and could accept to move the trade forward. Chat kept negotiation lightweight so postage, grading, and timing stayed in one thread. Exact escrow, fees, and dispute flows depended on the shipped build; nothing here remains online.',
      },
      {
        type: 'h2',
        id: 'status',
        text: 'Status',
      },
      {
        type: 'p',
        text: 'The project is terminated: accounts, listings, and chat are no longer available. Treat this entry as a portfolio snapshot, not an invitation to trade.',
      },
    ],
  },
  {
    slug: 'rock-paper-scissors-pvp',
    name: 'Rock Paper Scissors PvP',
    tagline:
      'On-chain player-vs-player Rock Paper Scissors: deposit to the in-game wallet, queue for a match, winner takes the pot after fees—loser loses the staked amount.',
    metaDescription:
      'Stake-based on-chain RPS: in-game deposits, matchmaking, winner earns opponent stake minus fees, full loss on defeat.',
    pricingLine: 'Stake-based — net payout = opponent deposit minus fees',
    features: [
      'Fund an in-game balance before you can enter matchmaking',
      'Find an opponent from the queue for a head-to-head round',
      'Outcomes settled on-chain with verifiable game rules',
      'Winner receives the rival’s stake minus protocol or house fees',
      'Loser forfeits the full amount committed to that match',
      'High-risk, zero-sum economics—treat stakes as money you may lose',
    ],
    content: [
      {
        type: 'p',
        text: 'Rock Paper Scissors PvP treats each duel as a short wagering session: both sides lock value into escrow or an in-game ledger, reveal their move according to the contract or game client, and settlement moves the combined stake to the winner after fees. The model is deliberately harsh for the defeated player—their contribution to the pot is gone once the round closes.',
      },
      { type: 'h2', id: 'how-it-works', text: 'How it works' },
      {
        type: 'p',
        text: 'Players first deposit into the product wallet so the matcher knows they can cover a wager. After joining the queue, the system pairs two funded accounts, collects aligned stakes for that table, runs Rock–Paper–Scissors resolution, and distributes funds: the winning address receives opponent funds minus any service or network fee baked into the rules. A tie or rematch policy, if any, would be defined in the shipped smart contracts and UI.',
      },
      {
        type: 'h2',
        id: 'risks',
        text: 'Risks',
      },
      {
        type: 'p',
        text: 'This is real-money or real-token gameplay with binary outcomes. Slippage, MEV, client bugs, or ambiguous move timing can all cause losses beyond “losing fair and square.” Read audits, fee tables, and jurisdictional restrictions before touching mainnet—this portfolio entry is descriptive only.',
      },
    ],
  },
  {
    slug: 'gofan',
    name: 'GoFan',
    tagline:
      'Digital ticketing for U.S. high school athletics and events—schools sell tickets, fans buy on mobile.',
    metaDescription:
      'GoFan: major U.S. high school ticketing platform for games, passes, and school events at gofan.co.',
    pricingLine: 'Ticket and pass pricing set by schools and events',
    features: [
      'Built for high school programs: sports, activities, and venue entry',
      'Fans purchase and present digital tickets without paper passes',
      'Schools and associations manage sales, admission, and reporting in one system',
      'National footprint—the largest high school ticketing solution in the U.S. (per GoFan)',
      'Mobile-friendly purchase and redemption flow',
      'Event fees and bundles follow each organizer’s setup on GoFan',
    ],
    ctaUrl: 'https://gofan.co/',
    ctaLabel: 'Visit GoFan',
    content: [
      {
        type: 'p',
        text: 'GoFan positions itself as the go-to digital ticket rail for American high school sports and related events. The product replaces cash windows and printed stubs with phone-based admission while giving administrators tools to price games, season passes, and special nights consistently.',
      },
      { type: 'h2', id: 'who-its-for', text: 'Who it is for' },
      {
        type: 'p',
        text: 'Athletic departments, activity offices, and partner associations publish events on GoFan; families and students buy in a few taps. Capabilities around reporting, fraud prevention, and gate staffing sit on the operator side—exact modules change over time, so rely on gofan.co for the current feature list.',
      },
      {
        type: 'h2',
        id: 'note',
        text: 'Note',
      },
      {
        type: 'p',
        text: 'This portfolio entry summarizes public positioning only; it is not an endorsement and does not cover contracts, revenue shares, or state athletic rules. Source: gofan.co.',
      },
    ],
  },
  {
    slug: 'wuffitap',
    name: 'WuffiTap',
    tagline:
      'Telegram tap-to-earn game in the WUFFI pack—rack up points, climb seasons, and tie progress to the $WUF ecosystem (TON and other chains).',
    metaDescription:
      'WuffiTap: launch @Wuffitap_Bot on Telegram; earn PAWs and rewards in the WUFFI arcade, same broad genre as popular TON tap miners.',
    pricingLine:
      'Free to start — optional boosts & on-chain actions per Wuffi rules',
    features: [
      'Launches from Telegram via @Wuffitap_Bot — tap- and quest-driven “social mining”',
      'Same ballpark as Hamster Kombat–style TON games: grind points, seasons, leaderboards',
      'Earn PAWs from tapping, quests, check-ins, referrals, and in-bot boosts',
      '$WUF (WUFFI) spans Solana, Base, WAX, and TON — rewards bridge out per official tools',
      'TapBot, TREATs, energy/boost mechanics, and seasonal prize pools on the live product',
      'Universe hub and token info on wuffi.io; always read current payout and T&Cs',
    ],
    ctaUrl: 'https://t.me/Wuffitap_Bot',
    ctaLabel: 'Open Telegram bot',
    content: [
      {
        type: 'p',
        text: 'WuffiTap is WUFFI’s Telegram-first arcade loop: players open the bot, burn energy on taps, complete quests, and chase leaderboard ranks while the wider site wuffi.io explains how $WUF fits across chains, partners, and burns. The pitch mirrors other breakout TON-era tap earners—easy onboarding, daily habit, crypto upside—without replacing the live ruleset inside the bot.',
      },
      { type: 'h2', id: 'how-it-fits', text: 'How it fits together' },
      {
        type: 'p',
        text: 'In-game currencies like PAWs and seasonal rewards sit upstream of token plumbing that WUFFI documents publicly (bridges, staking tiers, arcade titles). Converting play time into liquid $WUF depends on active campaigns, snapshots, and disclosure on wuffi.io—never assume parity between tap score and token balance.',
      },
      {
        type: 'h2',
        id: 'links',
        text: 'Links',
      },
      {
        type: 'p',
        text: 'Play: t.me/Wuffitap_Bot. Ecosystem: wuffi.io. Token programs, burns, and third-party DEX links change frequently—verify contract addresses on official pages only.',
      },
    ],
  },
  {
    slug: 'virl-marketplace',
    name: 'vIRL Marketplace',
    tagline:
      'WAX-native NFT marketplace and creator tools—mint collections, list assets, and plug into the WAX ecosystem.',
    metaDescription:
      'vIRL Marketplace at virl.com: NFT trading and creation for the WAX blockchain, widgets, and collection onboarding.',
    pricingLine: 'Network and marketplace fees per WAX & vIRL terms',
    features: [
      'Marketplace for buying, selling, and browsing NFTs on WAX',
      'NFT Creator flow to launch collections and reach WAX collectors',
      'Connect a WAX-compatible wallet to list and purchase',
      'Resources for WAX Widget embeds and minting guides (per site docs)',
      'Positioned as a flagship venue for WAX NFTs—virl.com branding',
      'Blog, docs, and FAQ for creators and integrators',
    ],
    ctaUrl: 'https://virl.com/',
    ctaLabel: 'Visit vIRL',
    content: [
      {
        type: 'p',
        text: 'vIRL Marketplace is a consumer-facing storefront and tooling layer aimed at the WAX NFT economy: collectors spin up wallets, creators publish drops, and partners can lean on community-oriented guides like widget placement and collection minting. The product competes in the same lane as other WAX marketplaces while emphasizing creator onboarding copy on the homepage.',
      },
      { type: 'h2', id: 'for-creators', text: 'For creators' },
      {
        type: 'p',
        text: 'The site funnels independent artists and brands through collection creation, asset definition, and distribution across WAX’s user base—exact review steps, fees, and custody assumptions live in vIRL’s terms and docs, not in this portfolio blurb.',
      },
      {
        type: 'h2',
        id: 'note',
        text: 'Note',
      },
      {
        type: 'p',
        text: 'Marketing statistics (audience size, “hottest” lists) rotate with campaigns. Use virl.com and linked documentation before making production decisions. Source: virl.com.',
      },
    ],
  },
  {
    slug: 'sugarsenpai',
    name: 'SugarSenpai',
    tagline:
      'Casual Web3 game on Sei—match-style puzzles, daily quests, shop, and lucky-spin rewards with collectible characters.',
    metaDescription:
      'SugarSenpai at sugarsenpai.com: puzzle gameplay, quests, leaderboard, shop, and spins on the Sei network.',
    pricingLine: 'In-game shop, mints, and spins — see sugarsenpai.com',
    features: [
      'Browser-first experience centered on light puzzle / match play',
      'Daily quests, leaderboard, and progression loops (per on-site routes)',
      'Shop and Lucky Spin for cosmetics, boosts, and bonus rewards',
      'Collectible character NFTs minted to the player wallet when purchased',
      'Built for the Sei ecosystem — connect and transact per wallet prompts',
      'Official hub: sugarsenpai.com (quest, shop, spins, and policy pages)',
    ],
    ctaUrl: 'https://sugarsenpai.com/',
    ctaLabel: 'Visit SugarSenpai',
    content: [
      {
        type: 'p',
        text: 'SugarSenpai pairs kawaii presentation with blockchain-backed collectibles: you play short puzzle sessions, earn tickets or currency equivalents, then feed those into wheels or the storefront for upgrades. NFT minting hooks tie cosmetic or roster items to the same address you connect in the client.',
      },
      { type: 'h2', id: 'how-to-start', text: 'How to start' },
      {
        type: 'p',
        text: 'Load sugarsenpai.com, link a compatible Sei wallet if the mode you want requires on-chain purchases, then follow the quest and shop flows the UI exposes. Economics (entry fees, spin odds, royalty splits) change with seasons—read the privacy policy and any quest copy before spending.',
      },
      {
        type: 'h2',
        id: 'note',
        text: 'Note',
      },
      {
        type: 'p',
        text: 'Third-party dashboards may show historical stats; treat the live site as authoritative for outages, migrations, or chain upgrades. Source: sugarsenpai.com.',
      },
    ],
  },
  {
    slug: 'resume-builder',
    name: 'Resume Builder',
    tagline:
      'B2B credentials pipeline: employers attest certifications (e.g. AWS, Figma), mint achievement NFTs, staff export a resume and surface it on LinkedIn—project concluded.',
    metaDescription:
      'Archival overview of Resume Builder: company-granted achievements as NFTs, employee resume export, and LinkedIn-oriented sharing—no live product.',
    pricingLine: 'Concluded — product sunset',
    features: [
      'Companies issue or verify skill milestones and training completions for their people',
      'Represent achievements as NFTs so attestations stay portable and timestamped',
      'Employees aggregate proofs into a structured résumé or profile inside the app',
      'One-click or guided export aimed at LinkedIn and similar professional networks',
      'Designed for HR, L&D, and internal academies—not consumer-only job boards',
      'Deployment has been shut down; this entry documents the concept only',
    ],
    content: [
      {
        type: 'p',
        text: 'Resume Builder targeted the gap between corporate learning systems and public résumés. An administrator mapped credentialed programs—cloud certifications, design tool mastery, security training—to on-chain badges. Once minted to an employee wallet or account, those assets fed a résumé composer that emphasized verifiable accomplishment instead of self-reported bullet lines.',
      },
      { type: 'h2', id: 'how-it-worked', text: 'How it worked' },
      {
        type: 'p',
        text: 'HR connected identity records, triggered mints when a cohort passed an exam or workshop, and optionally synced expiry metadata. Employees curated which NFTs appeared on an outward-facing CV layout, then pushed summaries or media to LinkedIn per that era’s APIs and Terms. Wallet custody, revocation, and privacy review were meant to sit with each employer’s legal team.',
      },
      {
        type: 'h2',
        id: 'status',
        text: 'Status',
      },
      {
        type: 'p',
        text: 'The service is terminated: no minting, résumé export, or LinkedIn integration remains available. Treat this description as a portfolio artifact, not an active integration.',
      },
    ],
  },
] as const;

const bySlug = new Map(productDetails.map((p) => [p.slug, p] as const));

/**
 * @param slug - URL segment under `/products`.
 * @returns Detail record or undefined when unknown.
 */
export function getProductDetail(
  slug: string
): ProductDetailRecord | undefined {
  return bySlug.get(slug);
}

/**
 * Slugs to pre-render for `generateStaticParams`.
 *
 * @returns Product URL segments under `/products`.
 */
export function getAllProductSlugs(): string[] {
  return productDetails.map((p) => p.slug);
}
