/** Terminal `ls socials` / footer-style links (keep in sync with `AppConfig.social`). */
export type HomeSocial = {
  url: string;
  label: string;
};

/** Product row for `ls products` and product cards; links to the live product `url`. */
export type HomeProduct = {
  name: string;
  id: string;
  description: string;
  url: string;
  pricing?: string | undefined;
};

/** FIGlet `slant` output for “Hoang Tran” (same family as the BRADEA banner). */
export const homeAsciiLines = [
  '    __  __                           ______               ',
  '   / / / /___  ____ _____  ____ _   /_  __/________ _____ ',
  '  / /_/ / __ \\/ __ `/ __ \\/ __ `/    / / / ___/ __ `/ __ \\',
  ' / __  / /_/ / /_/ / / / / /_/ /    / / / /  / /_/ / / / /',
  '/_/ /_/\\____/\\__,_/_/ /_/\\__, /    /_/ /_/   \\__,_/_/ /_/ ',
  '                        /____/                            ',
] as const;

export const homeSocials: readonly HomeSocial[] = [
  { url: 'https://github.com/', label: 'github' },
  { url: 'https://x.com/', label: 'x / twitter' },
  { url: 'https://www.linkedin.com/in/', label: 'linkedin' },
  { url: 'https://codepen.io/', label: 'codepen' },
  { url: 'mailto:hello@example.com', label: 'email' },
] as const;

export const homeProducts: readonly HomeProduct[] = [
  {
    name: 'My Cloud Wallet',
    id: 'mycloudwallet',
    description:
      'Official WAX wallet — social signup, tokens, NFTs, and dApps in the browser.',
    url: '/products/mycloudwallet',
    pricing: 'Free — network fees apply',
  },
  {
    name: 'WAX NFT & Token Bridge',
    id: 'wax-bridge',
    description:
      'Cross-chain NFT and token bridging between WAX and supported EVM networks.',
    url: '/products/wax-bridge',
    pricing: 'See bridge for fees',
  },
  {
    name: 'Miss Blockcharm',
    id: 'miss-blockcharm',
    description:
      'Miss Charm 2023 on-chain voting with MBC tokens (concluded — see Tuổi Trẻ article).',
    url: '/products/miss-blockcharm',
    pricing: '2023 · ended',
  },
  {
    name: 'GACHA',
    id: 'gacha-packs',
    description: 'Digital pack pulls and live gacha drops at pull.gacha.game.',
    url: '/products/gacha-packs',
    pricing: 'See packs',
  },
  {
    name: 'Pokemon Auction',
    id: 'pokemon-auction',
    description:
      'P2P Pokémon card listings, bids, offers, chat, and trades — concluded.',
    url: '/products/pokemon-auction',
    pricing: 'Ended',
  },
  {
    name: 'Rock Paper Scissors PvP',
    id: 'rock-paper-scissors-pvp',
    description:
      'On-chain RPS: deposit, matchmaking, winner takes pot after fees, loser loses stake.',
    url: '/products/rock-paper-scissors-pvp',
    pricing: 'Stake-based',
  },
  {
    name: 'GoFan',
    id: 'gofan',
    description:
      'U.S. high school event ticketing — digital sales and mobile entry via gofan.co.',
    url: '/products/gofan',
    pricing: 'Per event / school',
  },
  {
    name: 'WuffiTap',
    id: 'wuffitap',
    description:
      'Telegram tap game — earn PAWs, seasons & $WUF (WUFFI); like TON tap miners.',
    url: '/products/wuffitap',
    pricing: 'Free · boosts optional',
  },
  {
    name: 'vIRL Marketplace',
    id: 'virl-marketplace',
    description:
      'WAX NFT marketplace and creator tools — mint & trade at virl.com.',
    url: '/products/virl-marketplace',
    pricing: 'Fees on chain / site',
  },
  {
    name: 'SugarSenpai',
    id: 'sugarsenpai',
    description:
      'Sei puzzle Web3 game — quests, shop, lucky spin, collectible NFTs.',
    url: '/products/sugarsenpai',
    pricing: 'Shop & mints',
  },
  {
    name: 'Resume Builder',
    id: 'resume-builder',
    description:
      'B2B achievement NFTs → employee résumé & LinkedIn export — concluded.',
    url: '/products/resume-builder',
    pricing: 'Ended',
  },
] as const;
