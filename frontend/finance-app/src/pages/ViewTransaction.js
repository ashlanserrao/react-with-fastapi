import {useEffect, useState } from "react";
import api from "../api";

const ViewTransaction = () => {
    const [transactions, setTransactions] = useState([]);

    useEffect(() => {
        api.get("/transactions/").then((res) => setTransactions(res.data));
    }, []);

    return (
        <div className="container mt-4">
            <h3>Transactions</h3>

            <table className = "table table-boarded">
                <thead>
                    <tr>
                        <th>Amount</th>
                        <th>Category</th>
                        <th>Description</th>
                        <th>Income</th>
                        <th>Date</th>
                    </tr>
                </thead>
                <tbody>
                    {transactions.map((t) => (
                        <tr key = {t.id}>
                            <td>{t.amount}</td>
                            <td>{t.category}</td>
                            <td>{t.description}</td>
                            <td>{t.is_income ? "Yes" : "No"}</td>
                            <td>{t.date}</td>
                        </tr>
                    ))}
                </tbody>
            </table>
        
        </div>
    );
};

export default ViewTransaction;