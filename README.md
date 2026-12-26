# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react/README.md) uses [Babel](https://babeljs.io/) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh
# React Trading App

A frontend trading dashboard built with **React**, **Vite**, **Ant Design**, and **Axios**. It manages traders, displays stock quotes, handles account balances (deposits/withdrawals), and includes full form validation with a local mock-data fallback when no backend server is running.

## Features
- **Traders Dashboard (`/`)**: View all traders in an Ant Design table, add new traders via a validated modal form, and delete traders.
- **Quotes Page (`/quotes`)**: View live or mock stock quotes (ticker, last price, bid/ask prices & sizes) with a refresh button.
- **Trader Account Page (`/trader/:id`)**: View an individual trader's profile and balance, and perform validated deposit and withdrawal actions.
- **Input Validation**: Required field checks, email formatting, `DatePicker` for date of birth, and regex validation (`/^[1-9][0-9]*$/`) for whole-dollar fund amounts.
- **Graceful Mock Fallback**: Automatically falls back to local JSON datasets when the backend API is unreachable.

## Tech Stack
- **React** & **Vite 5**
- **React Router DOM** (`react-router-dom`)
- **Ant Design** (`antd` & `@ant-design/icons`)
- **Axios**

## Project Structure
```text
src/
├── component/
│   ├── Navbar.jsx
│   ├── QuoteList/
│   │   ├── QuoteList.jsx
│   │   └── QuoteListData.json
│   └── TraderList/
│       ├── TraderList.jsx
│       ├── TraderList.css
│       └── TraderListData.json
├── page/
│   ├── Dashboard.jsx
│   ├── Quotes.jsx
│   └── TraderAccount.jsx
├── util/
│   └── constant.js
└── App.jsx
