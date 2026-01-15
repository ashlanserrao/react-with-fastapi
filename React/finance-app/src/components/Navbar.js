import {Link} from "react-router-dom";

const Navbar = () =>{
    return (
        <nav className="navbar navbar-dark bg-primary">
            <div className="container-fluid">
                <span className="navbar-brand">Finance App</span>
                <div>
                    <Link className="btn btn-light me-2" to="/add">
                    Add Transaction
                    </Link>
                    <Link className="btn btn-light" to="/view">
                    View Transactions
                    </Link>
                </div>
            </div>
            
        </nav>
    );
};

export default Navbar;