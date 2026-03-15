# Shopmate

A minimal shopping cart API used as a **Git Flow practice project**.

## Project structure

```
shopmate/
├── src/
│   ├── app.js        ← entry point, wires everything together
│   ├── utils.js      ← shared helper functions
│   ├── products.js   ← product catalogue module
│   └── cart.js       ← (planned) shopping cart module
├── public/
│   └── index.html    ← simple status page
├── tests/
│   ├── runner.js     ← minimal test runner
│   ├── utils.test.js
│   └── products.test.js
├── CHANGELOG.md
└── package.json
```

## Running locally

```bash
node src/app.js
# → Server running on http://localhost:4000
```

## Running tests

```bash
npm test
```

## Planned features (good for branch practice)

| Feature | Branch name |
|---|---|
| Shopping cart module | `feature/cart` |
| User authentication | `feature/auth` |
| Discount / coupon codes | `feature/discounts` |
| Admin dashboard | `feature/admin-dashboard` |
