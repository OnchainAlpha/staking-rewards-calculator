# Staking Rewards Calculator with Validator Commission

**[Try the live demo →](https://onchainalpha.github.io/staking-rewards-calculator/)** · [All demos](https://onchainalpha.github.io/onchain-bureau-demos/)

A validator takes a share of earned rewards. Change the stake, reward rate, commission and time period to see how the tokens are split.

[Explore the launch simulator ↗](https://nova.onchainbureau.com/) · [Read the calculation](model.js) · [See the tests](model.test.cjs)

![A 1,000-token stake at 8% annual rewards produces 80 gross tokens and 72 net after 10% commission](preview.png)

**Want the rest of the code?** Join [Web3 BD Hub](https://t.me/web3bdhub) by referral or email [info@onchainbureau.com](mailto:info@onchainbureau.com?subject=GitHub%20%2F%20staking-rewards-calculator) to request access. Mention `staking-rewards-calculator` and the scenario you want to explore.

## Try it locally

[Download the demo](https://github.com/OnchainAlpha/staking-rewards-calculator/archive/refs/heads/main.zip), unzip it and open `index.html`. The app runs offline without a wallet, login or API key.

A fictional stake of 1,000 tokens earns 8% over 365 days. The validator takes 10% of the 80 tokens earned, leaving 72 for the staker. The original 1,000 tokens are unchanged.

Move commission to 25% to see the validator receive 20 tokens and the staker receive 60. Shorten the period to 90 days. The period return decreases, while the annual rate remains fixed.

## How commission is deducted

The calculator uses a fixed stake with simple daily accrual on a 365-day year. Enter the annual rate and commission as percentage points.

- Gross rewards = staked tokens × annual rate / 100 × days / 365
- Validator share = gross rewards × commission / 100
- Staker share = gross rewards − validator share
- Period return = staker share / original stake

The commission applies only to rewards. The model keeps rewards outside the stake and reports balances in tokens, without assuming a market price.

```js
const { stakingRewards } = require("./model.js");
const rewards = stakingRewards(1000, 8, 10, 365);
console.log(rewards.gross, rewards.validator, rewards.net); // 80 8 72
```

Run `node --test model.test.cjs` with Node.js 22 from this folder to check the examples.

The model assumes a fixed annual rate, a 365-day year and no compounding. It excludes downtime, slashing, lockups, token price movements and transaction costs. The model uses fictional inputs for education only. It gives no financial advice and never connects to a wallet or executes a transaction.

## Go further

[Browse all Onchain Bureau and Wirebrain demos](https://github.com/OnchainAlpha/onchain-bureau-demos) or [explore Onchain Bureau’s tools](https://onchainbureau.com/). Explore [Wirebrain](https://wirebrain.onchainbureau.com/) for campaign planning.
