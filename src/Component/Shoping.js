import React, { useState } from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';

function Shop() {
  const [balance, setBalance] = useState();
  const [transactions, setTransactions] = useState([]);
  const [newbalance, setNewBalance] = useState([]);
  const [filter, setFilter] = useState("All"); //new state for filter

  const [form, setForm] = useState({
    purpose: "",
    category: "Shopping",
    amount: "",
    date: "",
  });

  // Add Transaction
  function handleAdd() {
    if (!form.purpose || !form.amount || !form.date) 
      return;
        const newTrans = {
        purpose: form.purpose,
        category: form.category,
        amount: -Number(form.amount),
        date: form.date,
    };

    setTransactions([...transactions, newTrans]);
    setBalance((prev) => (prev ? prev - form.amount : 0 - form.amount));
    setForm({ purpose: "", category: "Shopping", amount: "", date: "" });
  }

  // Filter totals by category
  const getTotal = (category) =>
    transactions
      .filter((t) => t.category === category)
      .reduce((acc, t) => acc + Math.abs(t.amount), 0);

  // Filtered transactions
  const filteredTransactions =
    filter === "All"
      ? transactions
      : transactions.filter((t) => t.category === filter);

  return (
    <div className="container-fluid mt-4">
      <h3 className="mb-4 text-start">Financial Overview</h3>

      {/* Cards */}
      <div className="row text-white mb-4">
        <div className="col-md-3">
          <div className="card bg-dark p-4 text-light">
            <h5>Balance</h5>
            <h4>₹{balance}</h4>
            <div className="row">

              <div className="col-md">
                <input type="text" placeholder="Enter balance" value={newbalance} onChange={(e) => setNewBalance(e.target.value)} className="m-2"/>
              </div>

              <div className="col-md">
                <button className="btn text-light" onClick={() => {setBalance(Number(newbalance)); setNewBalance("");}}>Set</button>
              </div>

            </div>
          </div>
        </div>
        <div className="col-md-3">
          <div className="card bg-info p-5 text-dark">
            <h5>Shopping</h5>
            <h4>₹{getTotal("Shopping")}</h4>
          </div>
        </div>
        <div className="col-md-3">
          <div className="card bg-warning p-5 text-dark">
            <h5>Food & Drinks</h5>
            <h4>₹{getTotal("Food")}</h4>
          </div>
        </div>
        <div className="col-md-3">
          <div className="card bg-dark p-5 text-light">
            <h5>Others</h5>
            <h4>₹{getTotal("Others")}</h4>
          </div>
        </div>
      </div>

      {/* Transactions + Form */}
      <div className="row">
        <div className="col-md-8">
          <div className="card bg-light p-20">
            <h5 className="text-start ms-2 pt-4">Recent Transactions</h5>
            <p className="text-start pt-2 ms-2">
              Filter{" "}
              <select className="form-select-sm" value={filter} onChange={(e) => setFilter(e.target.value)}>
                <option>All</option>
                <option>Shopping</option>
                <option>Food</option>
                <option>Others</option>
              </select>
            </p>
            <table className="table">
              <thead className="table-light">
                <tr>
                  <th>Purpose</th>
                  <th>Category</th>
                  <th>Amount</th>
                  <th>Date</th>
                </tr>
              </thead>
              <tbody>
                {filteredTransactions.length > 0 ? (
                  filteredTransactions.map((t, i) => (
                    <tr key={i}>
                      <td>{t.purpose}</td>
                      <td>{t.category}</td>
                      <td className="text-danger">₹{t.amount}</td>
                      <td>{t.date}</td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>

        {/* Add Form */}
        <div className="col-md-4">
          <div className="card bg-light">
            <h5 className="text-start pt-4 ms-2">Add Expenditure</h5>
            <div className="p-3 shadow-sm">
              <input type="text" className="form-control mb-2" placeholder="Purpose" value={form.purpose} onChange={(e) => setForm({ ...form, purpose: e.target.value })}/>

              <input type="number" className="form-control mb-2" placeholder="Amount" value={form.amount} onChange={(e) => setForm({ ...form, amount: e.target.value })}/>

              <input type="date" className="form-control mb-2" value={form.date} onChange={(e) => setForm({ ...form, date: e.target.value })} />
                
              <select className="form-select mb-2" value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })  }>
                <option>Shopping</option>
                <option>Food</option>
                <option>Others</option>
              </select>

              <button className="btn btn-dark" onClick={handleAdd}>
                Add Transaction
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Shop;
