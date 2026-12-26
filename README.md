# Zad — loyalty rewards page

![Zad: the member card, the referral code and the rewards shelf](docs/desktop-front.png)

A loyalty programme page for an invented coffee roastery: a member card with the points balance and tier, six rewards priced in points, a redemption flow that deducts them, and a referral code to share.

**Live demo:** https://sabernasser-stack.github.io/zad-rewards/

**This is a self-built demo by Eng Saber**, made to show front-end and interface work. Zad is an invented roastery: the member, the points, the rewards and every price on the page were made up. Nothing can be redeemed, no account exists and no payment is taken. It is not client work.

## What it demonstrates

- **A member card that says where you stand**: points balance, tier, and how far the next tier is with a progress bar.
- **Rewards priced in points**: six rewards, the ones the balance cannot cover locked and telling you how many points are still needed.
- **A redemption flow that changes the account**: confirming deducts the points, moves the tier bar, and writes the redemption into the activity feed.
- **A filter for what the balance buys today**, so a member with a small balance sees only what is within reach.
- **A referral code with a copy button**, and a note on what the friend and the member each get.
- **Responsive layout**: the same page on phone, tablet and desktop.

## How it is built

HTML5, CSS3 and vanilla JavaScript, with no build step and no libraries. The member, the rewards and the feed live in one data block at the top of `app.js`. All state stays in the browser and nothing is sent anywhere; the page says so in its footer.

## Screenshots

| Rewards | Redemption |
| --- | --- |
| ![Front](docs/desktop-front.png) | ![Redeem](docs/desktop-redeem.png) |

| After redeeming | Full page |
| --- | --- |
| ![After](docs/desktop-after.png) | ![Full page](docs/desktop-full.png) |

| Phone | Phone rewards |
| --- | --- |
| ![Mobile](docs/mobile-front.png) | ![Mobile rewards](docs/mobile-rewards.png) |

---

Designed & built by Eng Saber — [Mostaql](https://mostaql.com/u/sabernasser) · [Fiverr](https://www.fiverr.com/saber_nasser) · [Freelancer](https://www.freelancer.com/u/sabernasser) · [LinkedIn](https://www.linkedin.com/in/saber-nasser-b3685740b)
