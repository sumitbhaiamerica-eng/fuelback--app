# FuelBack - Shell Fuel Gift Card App

Shell Fuel Gift Card with Rebate Cashback UI (Android WebView App).

## Features
- Exact FuelBack Shell Fuel Gift Card UI
- 4.5% FuelBack Cashback promo page
- Denomination selector (Rs. 500 / 1,000 / 2,000 / 5,000)
- Rebate Card Claim Form Modal
- Product details, How It Works steps & Footer
- Offline WebView assets

## APK Download (GitHub Actions)
1. Repository ke **Actions** tab me jayein.
2. **Build FuelBack APK** workflow run hone ke baad **Artifacts** se `FuelBack-Shell-App-APK.zip` download karein.
3. Unzip karke `app-debug.apk` install karein.

## Customization
- UI files: `app/src/main/assets/www/`
- Form data currently `localStorage` me save hota hai; Admin Panel API `script.js` ke `submitForm()` me connect kar sakte hain.
