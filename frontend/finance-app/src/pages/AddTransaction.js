import { useState } from "react";
import api from "../api";

const AddTransaction = () => {
    const [formData, setFormData] = useState({
        amount: '',
        category: '',
        description: '',
        is_income: '',
        date: '',
    });

    const [file, setFile] = useState(null);

    const handleInputChange = (e) => {
        const value = 
        e.target.type === "checkbox" ? e.target.checked : e.target.value;
        setFormData({
            ...formData,
            [e.target.name]: value 
        });
    };

    const handleFileChange = (e) => {
        setFile(e.target.files[0]);
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        // Submitting transaction data
        await api.post("/transactions/", formData);
        
        // Submit file if present

        if (file) {
            const form = new FormData();
            form.append("file", file);
            await api.post("/upload/", form);
        }

        alert("Transaction submitted");

    };

    return (
        <div className="container mt-4">
            <h3>Add Transaction</h3>
            <form onSubmit={handleSubmit}>
                <input className="form-control mb-2" name="amount" placeholder="Amount" onChange={handleInputChange} />
                <input className="form-control mb-2" name="category" placeholder="Category" onChange={handleInputChange} />
                <input className="form-control mb-2" name="description" placeholder="Description" onChange={handleInputChange} />
                <input className="form-control mb-2" name="date" placeholder="Date" onChange={handleInputChange} />

                <div className="form-check mb-2">
                    <input className="form-check-input" type="checkbox" name="is_income" onChange={handleInputChange} />
                    <label className="form-check-label">Is Income</label>
                </div>

                <input className="form-control mb-3" type="file" accept=".csv, .txt" onChange={handleFileChange} />
                <button className="btn btn-primary">Submit</button>
            </form>
        </div>
    );

};

export default AddTransaction;
