# 💰 Expense Splitter

A simple and interactive React application for managing shared expenses, tracking payments, and calculating who owes whom.

Expense Splitter helps groups organize their expenses and settle payments fairly without doing manual calculations.

![Expense Splitter](screenshots/expense-splitter.png)

## ✨ Features

- 👥 **People Management** — Add and manage group members.
- 💵 **Expense Tracking** — Record expenses and identify who paid.
- 🗑️ **Delete Expenses** — Remove a wrong expense from the history.
- 📊 **Total Expenses** — Automatically calculate the group's total spending.
- ⚖️ **Fair Share Calculation** — Calculate each person's equal share of the total expenses.
- 🧮 **Payment Summary** — Track how much each person paid and their balance.
- 🤝 **Settlement Plan** — Calculate who should pay whom and how much.
- 📱 **Responsive Design** — Clean interface for desktop and mobile screens.

## 🛠️ Built With

- React
- JavaScript (ES6+)
- CSS
- React Hooks:
  - `useState`
  - `useReducer`

## 📸 How It Works

1. Add people to your group.
2. Record an expense and select who paid.
3. The application calculates everyone's fair share.
4. View individual payment balances.
5. Check the settlement plan to see who owes money and who should receive it.

## ⚙️ Installation

Clone the repository:

```bash
git clone YOUR_REPOSITORY_URL
```

Navigate into the project:

```bash
cd YOUR_PROJECT_FOLDER
```

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

Open the local URL provided by Vite in your browser.

## 🧠 What I Practiced

This project helped me practice important React concepts:

- Managing multiple states with `useState`.
- Managing complex state transitions with `useReducer`.
- Handling controlled form inputs.
- Rendering dynamic lists with `.map()`.
- Filtering and calculating data with `.filter()` and `.reduce()`.
- Working with arrays of objects.
- Implementing a basic settlement algorithm.
- Separating component logic and styling.

## 📌 Current Calculation Rules

Expense Splitter currently assumes:

- All group members share every recorded expense equally.
- The person recorded as the payer initially pays the full expense.
- Positive balances represent money a person should receive.
- Negative balances represent money a person owes.

## 🚀 Future Improvements

- Support unequal expense sharing.
- Allow editing expenses.
- Add expense categories.
- Add persistent storage.
- Improve currency support.

## 👨‍💻 Author

**Muhiadin Yusuf**

GitHub: [@Muhiadin-Yusuf](https://github.com/Muhiadin-Yusuf)

---

*Built with React as part of my journey to becoming a better software developer.*