import { useState } from "react";

const INITIAL_TRADERS = [
  { id: 1, firstName: "Jane", lastName: "Doe", email: "jane.doe@example.com" },
  { id: 2, firstName: "John", lastName: "Smith", email: "john.smith@example.com" },
];

function Dashboard() {
  const [traders, setTraders] = useState(INITIAL_TRADERS);

  const handleAddTrader = () => {
    const newId = traders.length ? Math.max(...traders.map((t) => t.id)) + 1 : 1;
    const newTrader = {
      id: newId,
      firstName: "New",
      lastName: `Trader ${newId}`,
      email: `trader${newId}@example.com`,
    };
    setTraders([...traders, newTrader]);
  };

  const handleDeleteTrader = (id) => {
    setTraders(traders.filter((trader) => trader.id !== id));
  };

  return (
    <div style={{ padding: "24px" }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <h1>Traders Dashboard</h1>
        <button onClick={handleAddTrader}>+ Add Trader</button>
      </div>

      <table border="1" cellPadding="10" style={{ width: "100%", borderCollapse: "collapse", marginTop: "16px" }}>
        <thead>
          <tr>
            <th>First Name</th>
            <th>Last Name</th>
            <th>Email</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {traders.map((trader) => (
            <tr key={trader.id}>
              <td>{trader.firstName}</td>
              <td>{trader.lastName}</td>
              <td>{trader.email}</td>
              <td>
                <button onClick={() => handleDeleteTrader(trader.id)}>Delete</button>
              </td>
            </tr>
          ))}
          {traders.length === 0 && (
            <tr>
              <td colSpan="4" style={{ textAlign: "center" }}>
                No traders found.
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}

export default Dashboard;