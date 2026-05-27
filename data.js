// Static facts about Bitcoin used by script.js
window.BTC_DATA = {
  facts: [
    { k: "Launched", v: "Jan 3, 2009" },
    { k: "Creator", v: "Satoshi Nakamoto" },
    { k: "Max supply", v: "21,000,000" },
    { k: "Block time", v: "~10 min" },
    { k: "Consensus", v: "Proof of Work" },
    { k: "Ticker", v: "BTC" }
  ],
  how: [
    { title: "Wallets", body: "A wallet holds a private key. The key signs transactions; whoever holds it controls the coins." },
    { title: "Transactions", body: "Signed transfers get broadcast to the network and wait in the mempool until a miner includes them in a block." },
    { title: "Mining", body: "Miners race to find a hash that satisfies the network's difficulty target. The winner publishes the next block and earns the reward plus fees." },
    { title: "Blockchain", body: "Every block links to the one before it. Rewriting history would mean redoing all the work since, which the network's hash power makes impractical." }
  ],
  halvings: [
    { date: "Nov 28, 2012", block: "210,000", reward: "50 → 25 BTC", note: "First halving" },
    { date: "Jul 9, 2016",  block: "420,000", reward: "25 → 12.5 BTC", note: "Second halving" },
    { date: "May 11, 2020", block: "630,000", reward: "12.5 → 6.25 BTC", note: "Third halving" },
    { date: "Apr 19, 2024", block: "840,000", reward: "6.25 → 3.125 BTC", note: "Fourth halving" },
    { date: "~2028",        block: "1,050,000", reward: "3.125 → 1.5625 BTC", note: "Projected" }
  ],
  timeline: [
    { year: "2008", text: "Satoshi Nakamoto publishes the Bitcoin whitepaper to a cryptography mailing list." },
    { year: "2009", text: "The genesis block is mined. The coinbase contains a Times headline about bank bailouts." },
    { year: "2010", text: "Laszlo Hanyecz pays 10,000 BTC for two pizzas. Bitcoin Pizza Day is born." },
    { year: "2011", text: "Satoshi stops posting publicly and disappears." },
    { year: "2013", text: "Bitcoin crosses $1,000 for the first time." },
    { year: "2017", text: "Price runs to nearly $20,000 amid a global retail mania, then crashes." },
    { year: "2021", text: "El Salvador adopts Bitcoin as legal tender. Price tops $69,000." },
    { year: "2024", text: "US spot Bitcoin ETFs launch. Fourth halving cuts the block reward to 3.125 BTC." }
  ]
};
