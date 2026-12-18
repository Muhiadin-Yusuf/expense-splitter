import React, { useReducer } from "react";
import "./ExpenseSplitter.css";

const ExpenseSplitter = () => {
  // FORM STATES
  const [input, setInput] = React.useState("");
  const [paidBy, setPaidBy] = React.useState("");
  const [amount, setAmount] = React.useState("");
  const [description, setDescription] = React.useState("");

  // INITIAL PEOPLE
  const initialState = [
    { id: 1, name: "Ali" },
    { id: 2, name: "Mohamed" },
    { id: 3, name: "Ahmed" },
  ];

  // INITIAL EXPENSES
  const initialExpenses = [];

  // EXPENSE REDUCER
  const [expenses, expenseDispatch] = useReducer(
    expenseReducer,
    initialExpenses
  );

  function expenseReducer(state, action) {
    switch (action.type) {
      case "ADD_EXPENSE":
        return [...state, action.payload];

      // NEW: remove one expense by its id
      case "REMOVE_EXPENSE":
        return state.filter(
          (expense) => expense.id !== action.payload
        );

      default:
        return state;
    }
  }

  // PEOPLE REDUCER
  const [state, peopleDispatch] = useReducer(
    reducer,
    initialState
  );

  function reducer(state, action) {
    switch (action.type) {
      case "ADD_PERSON":
        return [
          ...state,
          { id: Date.now(), name: action.payload },
        ];

      case "REMOVE_PERSON":
        return state.filter(
          (person) => person.id !== action.payload
        );

      default:
        return state;
    }
  }

  // ADD EXPENSE
  function handleAddExpense() {
    if (!paidBy || !description.trim()) {
      alert("Please fill in all fields!");
      return;
    }

    if (
      !Number.isFinite(Number(amount)) ||
      Number(amount) <= 0
    ) {
      alert("Enter a valid amount greater than zero!");
      return;
    }

    const newExpense = {
      id: Date.now(),
      paidBy: Number(paidBy),
      amount: Number(amount),
      description: description.trim(),
    };

    expenseDispatch({
      type: "ADD_EXPENSE",
      payload: newExpense,
    });

    setPaidBy("");
    setAmount("");
    setDescription("");
  }

  // NEW: REMOVE EXPENSE
  function handleRemoveExpense(id) {
    expenseDispatch({
      type: "REMOVE_EXPENSE",
      payload: id,
    });
  }

  // CALCULATE TOTAL EXPENSES
  const totalExpenses = expenses.reduce(
    (acc, expense) => acc + expense.amount,
    0
  );

  // CALCULATE FAIR SHARE
  const fairShare =
    state.length > 0
      ? totalExpenses / state.length
      : 0;

  // CALCULATE EACH PERSON'S PAYMENTS AND BALANCE
  const peopleTotals = state.map((person) => {
    const totalPaid = expenses.reduce((acc, expense) => {
      if (expense.paidBy === person.id) {
        return acc + expense.amount;
      }

      return acc;
    }, 0);

    return {
      id: person.id,
      name: person.name,
      totalPaid,
      balance: totalPaid - fairShare,
    };
  });

  // SETTLEMENT CALCULATION

  const creditors = peopleTotals
    .filter((person) => person.balance > 0)
    .map((person) => ({
      ...person,
      remaining: person.balance,
    }));

  const debtors = peopleTotals
    .filter((person) => person.balance < 0)
    .map((person) => ({
      ...person,
      remaining: Math.abs(person.balance),
    }));

  const settlements = [];

  let creditorIndex = 0;
  let debtorIndex = 0;

  while (
    creditorIndex < creditors.length &&
    debtorIndex < debtors.length
  ) {
    const creditor = creditors[creditorIndex];
    const debtor = debtors[debtorIndex];

    const payment = Math.min(
      creditor.remaining,
      debtor.remaining
    );

    settlements.push({
      id: settlements.length + 1,
      from: debtor.name,
      to: creditor.name,
      amount: payment,
    });

    creditor.remaining -= payment;
    debtor.remaining -= payment;

    if (creditor.remaining < 0.01) {
      creditorIndex++;
    }

    if (debtor.remaining < 0.01) {
      debtorIndex++;
    }
  }

  // ADD PERSON
  function handleAddPerson() {
    if (!input.trim()) return;

    peopleDispatch({
      type: "ADD_PERSON",
      payload: input.trim(),
    });

    setInput("");
  }

  // REMOVE PERSON
  function handleRemovePerson(id) {
    const hasExpenses = expenses.some(
      (expense) => expense.paidBy === id
    );

    if (hasExpenses) {
      alert(
        "This person has recorded expenses. Delete those expenses first, then remove the person."
      );
      return;
    }

    peopleDispatch({
      type: "REMOVE_PERSON",
      payload: id,
    });
  }

  // UI
  return (
    <div className="expense-app">

      {/* HEADER */}
      <header className="app-header">
        <div>
          <p className="eyebrow">PERSONAL FINANCE</p>
          <h1>Expense Splitter</h1>
          <p>Manage shared expenses without the confusion.</p>
        </div>

        <span className="header-icon">💰</span>
      </header>

      <main className="dashboard">

        {/* SUMMARY */}
        <section className="summary-grid">

          <div className="summary-card">
            <span>Total Expenses</span>
            <h2>${totalExpenses.toFixed(2)}</h2>
          </div>

          <div className="summary-card">
            <span>People</span>
            <h2>{state.length}</h2>
          </div>

          <div className="summary-card">
            <span>Fair Share Per Person</span>
            <h2>${fairShare.toFixed(2)}</h2>
          </div>

        </section>

        {/* PEOPLE */}
        <section className="panel">

          <div className="section-heading">
            <div>
              <h2>People</h2>
              <p>Manage everyone sharing the expenses.</p>
            </div>
          </div>

          <div className="people-grid">

            {state.map((person) => (
              <div className="person-card" key={person.id}>

                <div className="person-avatar">
                  {person.name.charAt(0).toUpperCase()}
                </div>

                <div className="person-info">
                  <strong>{person.name}</strong>
                  <span>Member</span>
                </div>

                <button
                  className="remove-btn"
                  onClick={() =>
                    handleRemovePerson(person.id)
                  }
                >
                  Remove
                </button>

              </div>
            ))}

          </div>

          <div className="add-person">

            <input
              type="text"
              placeholder="Enter person's name"
              value={input}
              onChange={(e) => setInput(e.target.value)}
            />

            <button
              className="primary-btn"
              onClick={handleAddPerson}
            >
              + Add Person
            </button>

          </div>

        </section>

        {/* ADD EXPENSE */}
        <section className="panel">

          <div className="section-heading">
            <div>
              <h2>Add an Expense</h2>
              <p>Record who paid and how much.</p>
            </div>
          </div>

          <div className="expense-form">

            <div className="form-group">
              <label>Paid by</label>

              <select
                value={paidBy}
                onChange={(e) => setPaidBy(e.target.value)}
              >
                <option value="">Select person</option>

                {state.map((person) => (
                  <option
                    key={person.id}
                    value={person.id}
                  >
                    {person.name}
                  </option>
                ))}

              </select>
            </div>

            <div className="form-group">
              <label>Amount ($)</label>

              <input
                type="number"
                placeholder="0.00"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
              />
            </div>

            <div className="form-group">
              <label>Description</label>

              <input
                type="text"
                placeholder="What was purchased?"
                value={description}
                onChange={(e) =>
                  setDescription(e.target.value)
                }
              />
            </div>

            <button
              className="primary-btn add-expense-btn"
              onClick={handleAddExpense}
              disabled={state.length === 0}
            >
              + Add Expense
            </button>

          </div>

        </section>

        {/* EXPENSE HISTORY */}
        <section className="panel">

          <div className="section-heading">
            <div>
              <h2>Expense History</h2>
              <p>All recorded expenses.</p>
            </div>

            <span className="count-badge">
              {expenses.length} expenses
            </span>
          </div>

          {expenses.length === 0 ? (
            <p className="empty-state">
              No expenses recorded yet.
            </p>
          ) : (

            <div className="expense-list">

              {expenses.map((expense) => (
                <div
                  className="expense-item"
                  key={expense.id}
                >

                  <div className="expense-icon">🧾</div>

                  <div className="expense-description">
                    <strong>{expense.description}</strong>

                    <span>
                      Paid by{" "}
                      {state.find(
                        (person) =>
                          person.id === expense.paidBy
                      )?.name || "Unknown person"}
                    </span>
                  </div>

                  <strong className="expense-amount">
                    ${expense.amount.toFixed(2)}
                  </strong>

                  {/* NEW: delete button */}
                  <button
                    className="remove-btn"
                    onClick={() =>
                      handleRemoveExpense(expense.id)
                    }
                  >
                    Delete
                  </button>

                </div>
              ))}

            </div>

          )}

        </section>

        {/* PAYMENT SUMMARY */}
        <section className="panel">

          <div className="section-heading">
            <div>
              <h2>Payment Summary</h2>
              <p>
                See how much each person paid and their balance.
              </p>
            </div>
          </div>

          <div className="payment-grid">

            {peopleTotals.map((person) => (
              <div
                className="payment-card"
                key={person.id}
              >

                <strong>{person.name}</strong>

                <p>Total paid</p>

                <h3>
                  ${person.totalPaid.toFixed(2)}
                </h3>

                <span
                  className={
                    person.balance >= 0
                      ? "balance-positive"
                      : "balance-negative"
                  }
                >
                  {person.balance >= 0
                    ? "Gets back"
                    : "Owes"}
                  : ${Math.abs(person.balance).toFixed(2)}
                </span>

              </div>
            ))}

          </div>

        </section>

        {/* SETTLEMENT PLAN */}
        <section className="panel settlement-panel">

          <div className="section-heading">
            <div>
              <h2>Settlement Plan</h2>
              <p>Who needs to pay whom?</p>
            </div>

            <span className="settlement-icon">🤝</span>
          </div>

          {settlements.length === 0 ? (
            <p className="empty-state">
              Everyone is settled!
            </p>
          ) : (

            <div className="settlement-list">

              {settlements.map((settlement) => (
                <div
                  className="settlement-item"
                  key={settlement.id}
                >

                  <div>
                    <strong>{settlement.from}</strong>
                    <span> pays </span>
                    <strong>{settlement.to}</strong>
                  </div>

                  <strong className="settlement-amount">
                    ${settlement.amount.toFixed(2)}
                  </strong>

                </div>
              ))}

            </div>

          )}

        </section>

      </main>

      <footer className="app-footer">
        Built with React, useReducer & JavaScript.
      </footer>

    </div>
  );
};

export default ExpenseSplitter;