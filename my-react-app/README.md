# Acme Widget Co - Shopping Basket

Shopping basket system for Acme Widget Co built with React and TypeScript.

## Features

- TypeScript implementation
- Basket class with `add()`, `remove()`, and `total()` methods
- Component-based React UI
- Configurable products, delivery rules, and offers

## Setup

```bash
npm install
npm run dev
```

## Project Structure

```
src/
├── components/    # React components
├── hooks/         # Custom hooks
├── Basket.ts      # Core basket logic
├── config.ts      # Configuration
└── types.ts       # TypeScript types
```

## Configuration

- **Products**: Red Widget ($32.95), Green Widget ($24.95), Blue Widget ($7.95)
- **Delivery**: Under $50: $4.95 | $50-$89.99: $2.95 | $90+: Free
- **Offer**: Buy one red widget, get the second half price

## Example Baskets

| Products | Total |
|----------|-------|
| B01, G01 | $37.85 |
| R01, R01 | $54.37 |
| R01, G01 | $60.85 |
| B01, B01, R01, R01, R01 | $98.27 |

## Assumptions

- Red widget offer applies to pairs (2nd item gets 50% off)
- Delivery calculated after discounts
- Values rounded to 2 decimal places
