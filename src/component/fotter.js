import "./fotter.css";

export default function Fotter(){
    return(
        <footer className="footer">
            <div className="footer-container">
                
                <div className="footer-left">
                    <h3>Accounting System</h3>
                    <p>Professional Company Management Dashboard</p>
                </div>

                <div className="footer-center">
                    <span>Customers</span>
                    <span>Companies</span>
                    <span>Reports</span>
                </div>

                <div className="footer-right">
                    <p>© 2025 All Rights Reserved</p>
                </div>

            </div>
        </footer>
    )
}