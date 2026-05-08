import Header from "./component/header";
import Fotter from "./component/fotter";
import CustomersList from "./component/CustomersList";
import Auth from "./component/Auth";
import UserPage from "./component/UserPage";
import CustomerPage from "./component/CustomerPage";
import { useState } from "react";

export default function App() {

const [isLoggedIn, setIsLoggedIn] = useState(
localStorage.getItem("isLoggedIn") === "true"
);

const user = JSON.parse(localStorage.getItem("currentUser"));

return (
<div>

{isLoggedIn ? (

user?.role === "admin" || user?.role === "superadmin" ? (

<>
<Header setIsLoggedIn={setIsLoggedIn} />
<CustomersList />
<Fotter/>
</>

) : user?.role === "user" ? (

<UserPage />

) : user?.role === "customer" ? (

<CustomerPage />

) : null

) : (

<Auth setIsLoggedIn={setIsLoggedIn} />

)}

</div>
);
}