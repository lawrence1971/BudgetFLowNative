# BudgetFlow Native

BudgetFlow is a real React Native mobile app project built from the provided 12-month budget sheet. It is not a WebView and does not open an HTML page inside the app.

## What is included

- Native mobile screens for Overview, Budget, Credit Cards, and Tools
- Editable budget amounts, sections, categories, and notes
- Correct section choices from the workbook
- Category suggestions based on the selected section
- Editable credit card names, balances, rates, due dates, payments, and notes
- Native modal option pickers for sections, categories, due dates, and months
- Local device persistence with AsyncStorage
- Exportable JSON backup from the Tools screen

## Run locally

```bash
npm install
npm run start
```

## Build an Android app

```bash
npm install
npm run build:android
```

For a local debug build with Android Studio installed:

```bash
npm install
npm run android
```
