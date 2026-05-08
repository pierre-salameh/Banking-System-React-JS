import { useState, useEffect } from "react";
import "./Auth.css";

export default function Auth({ setIsLoggedIn }) {

const [email, setEmail] = useState("");
const [password, setPassword] = useState("");
const [companyCode, setCompanyCode] = useState("");
const [role, setRole] = useState("user");
const [isLogin, setIsLogin] = useState(true);
const [selectedCompany, setSelectedCompany] = useState("");
 const [companies,setCompanies] = useState([]);
 const [name, setName] = useState("");

 

useEffect(() => {

const users = JSON.parse(localStorage.getItem("users")) || [];


const superAdminExists = users.find(u => u.role === "superadmin");

if (!superAdminExists) {

const superAdmin = {
email: "admin@gmail.com",
password: "0000",
role: "superadmin",
company: null,
companyCode: null
};

users.push(superAdmin);

localStorage.setItem("users", JSON.stringify(users));
}


const storedCompanies =
    JSON.parse(localStorage.getItem("companies")) || [];

  setCompanies(storedCompanies);

}, []);

const handleSignup = () => {

const users = JSON.parse(localStorage.getItem("users")) || [];
const customers = JSON.parse(localStorage.getItem("customers")) || [];
const companies = JSON.parse(localStorage.getItem("companies")) || [];

const userExists = users.find(u => u.email === email);
const customerExists = customers.find(c => c.email === email);

if (userExists || customerExists) {
alert("هذا الإيميل مستخدم مسبقاً");
return;
}


if(role === "customer"){

if(!name || !selectedCompany){
alert("ادخل الاسم واختر الشركة")
return
}

const newCustomer = {
id: Date.now(),
name: name,
email: email,
password: password,
company: selectedCompany,
role:"customer",
balance: 0,
transactions: []
}

customers.push(newCustomer)

localStorage.setItem("customers", JSON.stringify(customers))

alert("تم إنشاء حساب customer")

setIsLogin(true)

return
}



const company = companies.find(c => c.code === companyCode);

if (!company) {
alert("رمز الشركة غير صحيح");
return;
}

const newUser = {
email: email,
password: password,
company: company.name,
companyCode: company.code,
role: "user"
};

users.push(newUser);

localStorage.setItem("users", JSON.stringify(users));

alert("تم إنشاء الحساب");

setIsLogin(true);
};

const handleLogin = () => {

const users = JSON.parse(localStorage.getItem("users")) || [];
const customers = JSON.parse(localStorage.getItem("customers")) || [];



const foundUser = users.find(
(u) =>
u.email === email &&
u.password === password &&
(
u.role === "superadmin" ||
u.companyCode === companyCode
)
);

if (foundUser) {

localStorage.setItem("isLoggedIn", true);
localStorage.setItem("currentUser", JSON.stringify(foundUser));

setIsLoggedIn(true);
return
}



const foundCustomer = customers.find(
(c) =>
c.email === email &&
c.password === password &&
c.company === selectedCompany
);

if (foundCustomer) {



    const fakeToken = "bank-system-token-123"

    localStorage.setItem("token", fakeToken)

localStorage.setItem("isLoggedIn", true);
localStorage.setItem("currentUser", JSON.stringify(foundCustomer));

setIsLoggedIn(true);


return
}

alert("بيانات غير صحيحة");

};



return (
<div className="auth-container">

<div className="auth-card">

<h2 className="auth-title">
{isLogin ? "Sign In" : "Sign Up"}
</h2>

<select
className="auth-input"
value={role}
onChange={(e)=>setRole(e.target.value)}
>
<option value="user">User</option>
<option value="customer">Customer</option>
</select>


<input
className="auth-input"
type="email"
placeholder="Email"
onChange={(e) => setEmail(e.target.value)}
/>

<input
className="auth-input"
type="password"
placeholder="Password"
onChange={(e) => setPassword(e.target.value)}
/>



{!isLogin && role === "customer" && (

<input
className="auth-input"
type="text"
placeholder="Customer Name"
value={name}
onChange={(e)=>setName(e.target.value)}
/>

)}

{role === "user" && (
<input
className="auth-input"
type="text"
placeholder="Company Code"
onChange={(e) => setCompanyCode(e.target.value)}
/>
)}



{role === "customer" && (

<select
className="auth-input"
value={selectedCompany}
onChange={(e) => setSelectedCompany(e.target.value)}
>

<option value="">Select Company</option>

{companies.map(company => (
<option key={company.code} value={company.name}>
{company.name}
</option>
))}

</select>

)}


<button
className="auth-button"
onClick={isLogin ? handleLogin : handleSignup}
>
{isLogin ? "Login" : "Register"}
</button>

<p
className="auth-switch"
onClick={() => setIsLogin(!isLogin)}
>
{isLogin ? "Create new account" : "Already have account?"}
</p>

</div>

</div>
);
}