# Appfox Subscription

Help a Shopify merchant sell repeat deliveries that customers can change themselves. The app is live. The page’s goal is an install.

## Spine

- **Love** Recognizing a regular and knowing their usual order.
- **Villain** An empty fridge one week, a delivery due while the customer is away the next.
- **Turn** A standing order works best when customers can move it.
- **New life** Billing runs on schedule. The customer handles a change of plans, and the merchant can keep packing orders.
- **One action** Install free on Shopify.
- **The living thing** The Appfox fox sees the same parcel return at a different time.

**Arc** One ordinary day, stretched from the first checkout to the next renewal.

**Voice** Warm, matter-of-fact and reassuring. Tell the merchant who does what.

## Flow

### 1. Hook

A familiar can of lime soda and the Appfox fox. One screen. The cans repeat like deliveries. In the phone and still versions keep the offer above the parcel. The next question is how often.

> **Headline:** Sell subscriptions on Shopify.
> **Text:** Shoppers choose when to restock. They can pause or swap products. Shopify handles repeat payments.
> **Button:** Install free on Shopify
> **Small print:** Free for now · Every feature included

### 2. Choose the schedule

Let visitors try the product page as a shopper. Changing the interval changes the example dates that follow. One screen. Stack controls on a phone. With motion off, update the dates in place. Without scripts show the four-week plan.

> **Headline:** Every two weeks or every four?
> **Text:** You set the delivery options and the discount. Shoppers pick the schedule that fits their fridge.
> **Small print:** Example store · No order will be placed.

### 3. Renewal

A single checkout becomes a schedule. Keep the dates visible together in the static version, stacked on a phone. Half a screen, ending with the next planned delivery.

> **Headline:** One checkout starts the routine.
> **Text:** Choose your products and add the subscription widget to your theme. Customers pay through Shopify Checkout. Shopify bills them automatically on the schedule they chose.
> **Button:** Read the setup guide

### 4. Change of plans

The customer is going away. Pause the example subscription and resume it. Show the result in words as well as movement. Half a screen. Make the controls just as direct on a phone and with motion off.

> **Headline:** Out of town? Put deliveries on hold.
> **Text:** Subscribers can pause their plan, change products or cancel from their own portal. Your team can leave the inbox alone.
> **Small print:** Example subscription

### 5. Recovery

Switch back to the merchant. Show a failed payment moving to a retry with no promise of success. A short section, in order on small screens and with motion off.

> **Headline:** A declined card gets another try.
> **Text:** Appfox tries the charge again. A reminder gives your customer a chance to update their card.
> **Button:** See all features

### 6. Close

Pricing, migration support, integrations and FAQ stay in normal flow. The fox returns with another shipment. On a phone or without motion, keep the offer beside the action.

> **Headline:** What do your regulars run out of?
> **Text:** Start with the product they keep coming back for. Appfox Subscription is free for now, with no cap on active subscriptions.
> **Button:** Install free on Shopify

## Every other word

| Place | Text |
|---|---|
| Page title | Appfox Subscription for Shopify |
| Description | Offer subscribe-and-save on Shopify with recurring payments, a customer portal and automatic retries for failed payments. |
| Navigation | Appfox · Apps · Features · Pricing · Compare · Blog · Docs · How it works · Try the demo · Skip to the demo |
| Demo | Lime soda · 12 cans · $20 · Subscribe & save 10% · $18 per delivery |
| Timing | Deliver every · 2 weeks · 4 weeks · First order · Next delivery · May 8 · May 22 · June 5 |
| Portal | Next delivery · Pause subscription · On hold · Resume subscription · Deliveries are paused. |
| Resources | Integrations · Pricing · Before you install. · Compare subscription apps · View pricing · Contact support |
| Pictures | The Appfox fox carries a small carton of lime soda. Lime soda returns on a regular schedule. |

Use the site footer, app-specific install link, and the same answers on screen and in the FAQ schema.

## Claims

| Claim | Evidence | Checked |
|---|---|---|
| Shopify, subscriptions, discounts, portal controls, reminders and recovery | [Shopify listing](https://apps.shopify.com/appfox-subscriptions) | Listed |
| Native checkout, billing and retries | SubscriptionHowItWorks.tsx and SubscriptionFeatureClusters.tsx | Existing product copy |
| Free for now, no active subscription cap | Shopify listing and data/subscription-pricing.ts | New installs |
| $20, $18, 12 cans, 10%, dates and intervals | Fictional soda pack. Ten percent off $20 is $18. May 22 and June 5 are two and four weeks after May 8. | Example only |

## Decisions and gaps

Use lime soda from the homepage. Demonstrate pause and resume. Keep payment recovery separate from a customer-requested pause. Avoid claims that a payment will succeed. No customer records needed.
