# Git Flow – Hands-On Exercise

A step-by-step walkthrough using the **Shopmate** project.
Each section maps to a real Git Flow scenario.

---

## Prerequisites

Install the git-flow CLI (AVH edition):

```bash
# macOS
brew install git-flow-avh

# Ubuntu / Debian
apt install git-flow

# Windows (Chocolatey)
choco install gitflow-avh
```

Verify:

```bash
git flow version
```

---

## Setup

The repo has already been initialised for you with:
- `main` branch — contains the `v0.1.0` baseline
- `develop` branch — the integration branch

```bash
# Clone / enter the repo
cd example

# Confirm both branches exist
git branch -a

# Switch to develop to start working
git checkout develop
```

---

## Exercise 1 · Feature branch — Shopping Cart

> **Scenario:** You're adding a new `cart.js` module.

### 1-a. Start the feature

```bash
git flow feature start cart
# You are now on branch: feature/cart
```

### 1-b. Create the cart module

Create `src/cart.js`:

```js
// src/cart.js
const { formatPrice } = require('./utils');

const cart = [];

function addItem(product, quantity = 1) {
  const existing = cart.find(i => i.id === product.id);
  if (existing) {
    existing.quantity += quantity;
  } else {
    cart.push({ ...product, quantity });
  }
}

function removeItem(productId) {
  const idx = cart.findIndex(i => i.id === productId);
  if (idx !== -1) cart.splice(idx, 1);
}

function getTotal() {
  return cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
}

function getFormattedTotal() {
  return formatPrice(getTotal());
}

function getCart() {
  return [...cart];
}

module.exports = { addItem, removeItem, getTotal, getFormattedTotal, getCart };
```

### 1-c. Commit your work

```bash
git add src/cart.js
git commit -m "feat: add shopping cart module"
```

### 1-d. (Optional) Write a test

Create `tests/cart.test.js` — add assertions for `addItem`, `getTotal`, etc.
Run `npm test` to confirm they pass.

### 1-e. Finish the feature

```bash
git flow feature finish cart
# Merges feature/cart → develop
# Deletes feature/cart branch
```

### ✅ Check

```bash
git log --oneline --graph develop
# You should see the merge commit from feature/cart
```

---

## Exercise 2 · Feature branch — User authentication (parallel work)

> **Scenario:** While the cart feature was being built, a second developer starts work on authentication.

### 2-a. Start the feature (from develop)

```bash
git flow feature start auth
```

### 2-b. Create the auth stub

Create `src/auth.js`:

```js
// src/auth.js – stub (to be completed in a future sprint)
const users = [];

function register(username, password) {
  if (users.find(u => u.username === username)) {
    throw new Error('Username already taken');
  }
  users.push({ username, password, createdAt: new Date().toISOString() });
  return { success: true, username };
}

function login(username, password) {
  const user = users.find(u => u.username === username && u.password === password);
  if (!user) throw new Error('Invalid credentials');
  return { success: true, token: Buffer.from(`${username}:${Date.now()}`).toString('base64') };
}

module.exports = { register, login };
```

### 2-c. Commit and finish

```bash
git add src/auth.js
git commit -m "feat: add authentication stub"
git flow feature finish auth
```

---

## Exercise 3 · Release branch — v1.0.0

> **Scenario:** Both features are merged into develop. It's time to cut a release.

### 3-a. Start the release

```bash
git flow release start 1.0.0
# Branch: release/1.0.0  (off develop)
```

### 3-b. Bump the version

Edit `package.json`:

```json
"version": "1.0.0"
```

### 3-c. Update CHANGELOG

Edit `CHANGELOG.md` — move items from `[Unreleased]` to a new `[1.0.0]` section:

```md
## [1.0.0] – 2026-03-16

### Added
- Shopping cart module (`src/cart.js`)
- User authentication stub (`src/auth.js`)
```

### 3-d. Commit release prep

```bash
git add package.json CHANGELOG.md
git commit -m "chore: prepare release v1.0.0"
```

### 3-e. Finish the release

```bash
git flow release finish 1.0.0
# Merges release/1.0.0 → main  (and tags v1.0.0)
# Merges release/1.0.0 → develop  (back-ports any release fixes)
# Deletes release/1.0.0

# Push everything including the tag
git push origin main develop --tags
```

### ✅ Check

```bash
git tag          # should list: v0.1.0  v1.0.0
git log --oneline --graph main
```

---

## Exercise 4 · Hotfix branch — v1.0.1

> **Scenario:** A bug is reported in production: `getTotal()` doesn't handle
> an empty cart — it throws instead of returning `0`.

### 4-a. Start the hotfix (off main)

```bash
git flow hotfix start 1.0.1
# Branch: hotfix/1.0.1  (off main)
```

### 4-b. Fix the bug

In `src/cart.js`, update `getTotal`:

```js
function getTotal() {
  if (cart.length === 0) return 0;
  return cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
}
```

### 4-c. Bump the patch version

Edit `package.json`:

```json
"version": "1.0.1"
```

Update `CHANGELOG.md`:

```md
## [1.0.1] – 2026-03-16

### Fixed
- `getTotal()` now returns 0 for an empty cart instead of throwing
```

### 4-d. Commit the fix

```bash
git add src/cart.js package.json CHANGELOG.md
git commit -m "fix: getTotal returns 0 for empty cart"
```

### 4-e. Finish the hotfix

```bash
git flow hotfix finish 1.0.1
# Merges hotfix/1.0.1 → main  (tagged v1.0.1)
# Merges hotfix/1.0.1 → develop
# Deletes hotfix/1.0.1

git push origin main develop --tags
```

### ✅ Check

```bash
git tag           # v0.1.0  v1.0.0  v1.0.1
git log --oneline --graph --all
```

---

## Branch history at a glance

After all four exercises your `git log --oneline --graph --all` should look
roughly like this:

```
*   (HEAD -> main, tag: v1.0.1) Merge branch 'hotfix/1.0.1'
|\
| * fix: getTotal returns 0 for empty cart
|/
*   (tag: v1.0.0) Merge branch 'release/1.0.0'
|\
| *   Merge branch 'feature/auth' into develop
| |\
| | * feat: add authentication stub
| |/
| *   Merge branch 'feature/cart' into develop
| |\
| | * feat: add shopping cart module
| |/
| * (develop) initial commit
|/
* (tag: v0.1.0) initial commit
```

---

## Bonus challenges

| Challenge | Hint |
|---|---|
| Add a `feature/discounts` branch with a `discounts.js` module | Follow Exercise 1 |
| Simulate a conflict: edit `utils.js` on two feature branches simultaneously | Resolve the merge conflict in `git flow feature finish` |
| Set up branch protection on GitHub/GitLab | Require PRs before merging into `develop` and `main` |
| Add a CI step | Run `npm test` in a GitHub Actions workflow on every push to `develop` |
