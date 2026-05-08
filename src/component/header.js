import "./header.css";

export default function Header({ setIsLoggedIn }) {

const user = JSON.parse(localStorage.getItem("currentUser"));

return (

<div className="header-wrapper">

<header className="header-container">

<div className="header-left">
<h1>Accounting System</h1>
<div className="header-user">
Welcome {user?.email}
</div>
</div>

<div className="header-buttons">

<button
className="header-btn logout-btn"
onClick={() => {
localStorage.removeItem("isLoggedIn");
setIsLoggedIn(false);
}}
>
Logout
</button>

<button
className="header-btn reset-btn"
onClick={() => {
localStorage.clear();
window.location.reload();
}}
>
Reset App
</button>

</div>

</header>

</div>

);
}