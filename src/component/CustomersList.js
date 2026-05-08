
import { useState,useEffect } from "react";
import "./coustomerlist.css";

export default function CustomersList()
{

 const [customers, setCustomers] = useState([]);
 const [selectedCompany, setSelectedCompany] = useState("");
 const [name, setName] = useState("");
 const [selectedCustomer, setSelectedCustomer] = useState(null);
 const [search, setSearch] = useState("");
 const [companyName,setCompanyName] = useState("")
 const [companyCode,setCompanyCode] = useState("")
 const [companies,setCompanies] = useState([])
 const [email,setEmail] = useState("")
const [password,setPassword] = useState("")

 const currentUser = JSON.parse(localStorage.getItem("currentUser"));

useEffect(() => {
  const data = JSON.parse(localStorage.getItem("customers"));

  if (data) {
    const fixedData = data.map(c => ({
      ...c,
      balance: c.balance || 0,
      transactions: c.transactions || []
    }));

    setCustomers(fixedData);
  }

  const storedCompanies =
    JSON.parse(localStorage.getItem("companies")) || [];

  setCompanies(storedCompanies);

}, []);
const addCustomer = () => {

if (!name || !email || !password) {
alert("ادخل الاسم والايميل وكلمة المرور");
return;
}

const exists = customers.find(
c => c.email === email
);

if (exists) {
alert("العميل موجود مسبقاً");
return;
}


if (currentUser.role === "superadmin" && !selectedCompany) {
alert("اختر الشركة");
return;
}

const newCustomer = {
id: Date.now(),
name: name,
email: email,
password: password,
role: "customer",
balance: 0,
transactions: [],
company:
currentUser.role === "superadmin"
? selectedCompany
: currentUser.company
};

const updatedCustomers = [...customers, newCustomer];

setCustomers(updatedCustomers);

localStorage.setItem(
"customers",
JSON.stringify(updatedCustomers)
);

setName("");
setEmail("");
setPassword("");
};

const deleteCustomer = (id) => {

  const filtered = customers.filter(c => c.id !== id);

  setCustomers(filtered);

  localStorage.setItem("customers", JSON.stringify(filtered));
};




const addBalance = (id) => {

  const amount = prompt("ادخل المبلغ");

  if (!amount || isNaN(amount)) {
    alert("ادخل رقم صحيح");
    return;
  }

  const updated = customers.map(c => {
    if (c.id === id) {
      return {
        ...c,
        balance: (c.balance || 0) + Number(amount),

       transactions: [
         ...(c.transactions || []),
          {
            type: "deposit",
            amount: Number(amount),
            date: new Date().toLocaleString()
          }
        ]
      };
    }
    return c;
  });

  setCustomers(updated);
  localStorage.setItem("customers", JSON.stringify(updated));
};




const withdrawBalance = (id) => {

  const amount = prompt("ادخل المبلغ");

  if (!amount || isNaN(amount)) {
    alert("ادخل رقم صحيح");
    return;
  }

  const updated = customers.map(c => {
    if (c.id === id) {
      return {
        ...c,
        balance: (c.balance || 0) - Number(amount),

        transactions: [
          ...(c.transactions || []),
          {
            type: "withdraw",
            amount: Number(amount),
            date: new Date().toLocaleString()
          }
        ]
      };
    }
    return c;
  });

  setCustomers(updated);
  localStorage.setItem("customers", JSON.stringify(updated));
};




const visibleCustomers =
currentUser?.role === "superadmin"
? customers
: customers.filter(c => c.company === currentUser.company);

const total = visibleCustomers.reduce((sum, c) => sum + (c.balance || 0), 0);


const editBalance = (id) => {

  const amount = prompt("ادخل الرصيد الجديد");

  if (!amount || isNaN(amount)) {
    alert("ادخل رقم صحيح");
    return;
  }

  const updated = customers.map(c => {
    if (c.id === id) {
      return {
        ...c,

        balance: Number(amount),

        transactions: [
          ...(c.transactions || []),
          {
            type: "edit",
            amount: Number(amount),
            date: new Date().toLocaleString()
          }
        ]
      };
    }

    return c;
  });

  setCustomers(updated);
  localStorage.setItem("customers", JSON.stringify(updated));
};


const users = JSON.parse(localStorage.getItem("users")) || [];





const makeAdmin = (email) => {

const updated = users.map(u => {
if (u.email === email) {
return {
...u,
role: "admin"
};
}
return u;
});

localStorage.setItem("users", JSON.stringify(updated));

window.location.reload();
};










const createCompany = () => {

if(!companyName || !companyCode){
alert("ادخل اسم الشركة والكود")
return
}

const companies = JSON.parse(localStorage.getItem("companies")) || []

const exists = companies.find(c => c.code === companyCode)

if(exists){
alert("الكود مستخدم مسبقاً")
return
}

const newCompany = {
name: companyName,
code: companyCode
}

const updated = [...companies,newCompany]

localStorage.setItem("companies",JSON.stringify(updated))

setCompanies(updated)   // ← مهم جدا

alert("تم إنشاء الشركة")

setCompanyName("")
setCompanyCode("")
}


return (
<div className="page-container">



<h2>Customers</h2>

<div className="top-bar">

<input
className="input"
type="text"
placeholder="Customer Name"
value={name}
onChange={(e) => setName(e.target.value)}
/>




<input
type="email"
placeholder="Customer Email"
value={email}
onChange={(e)=>setEmail(e.target.value)}
/>

<input
type="password"
placeholder="Customer Password"
value={password}
onChange={(e)=>setPassword(e.target.value)}
/>

{currentUser?.role === "superadmin" && (

<select
className="input"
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

<button className="button" onClick={addCustomer}>
Add
</button>

<input
className="input"
type="text"
placeholder="Search customer..."
value={search}
onChange={(e) => setSearch(e.target.value)}
/>

</div>

<h3>
Total: {
currentUser.role === "superadmin"
? customers.length
: visibleCustomers.length
}
</h3>








{currentUser.role === "superadmin" && (

<div className="company-create">

<h3>Create Company</h3>

<input
placeholder="Company Name"
value={companyName}
onChange={(e)=>setCompanyName(e.target.value)}
/>

<input
placeholder="Company Code"
value={companyCode}
onChange={(e)=>setCompanyCode(e.target.value)}
/>

<button onClick={createCompany}>
Create Company
</button>

</div>

)}








{currentUser?.role === "superadmin" || currentUser?.role === "admin" ? (

<div>

{(
currentUser.role === "superadmin"
? companies.map(c=>c.name)
: [currentUser.company]
).map(company => (

<div key={company} className="company-card">

<h2 className="company-title">
{company}
<br></br>
<span className="company-code">
Code: {
companies.find(c => c.name === company)?.code
}
</span>
</h2>

<h4>Users:</h4>

<div className="users-box">
<ul>
{users
.filter(u => u.company === company)
.map((u,index) => (
<li key={index} className="user-item">
<span>{u.email} ({u.role})</span>

{currentUser.role === "superadmin" && u.role === "user" && (
<button className="button" onClick={() => makeAdmin(u.email)}>
Make Admin
</button>
)}

</li>
))}
</ul>
</div>

<h4>Customers:</h4>

<ul>
{customers
.filter(c => c.company === company)
.filter(c =>
search === "" ||
c.name.toLowerCase() === search.toLowerCase()
)
.map((c) => (

<li
key={c.id}
className="customer-item"
onClick={() => setSelectedCustomer(c)}
>

<span>
{c.name} : {c.balance} $
</span>

{currentUser.role !== "user" && (

<div className="customer-actions">

<button onClick={(e) => {
e.stopPropagation();
addBalance(c.id);
}}>
Deposit
</button>

<button onClick={(e) => {
e.stopPropagation();
withdrawBalance(c.id);
}}>
Withdraw
</button>

<button onClick={(e) => {
e.stopPropagation();
editBalance(c.id);
}}>
Edit
</button>

<button onClick={(e) => {
e.stopPropagation();
deleteCustomer(c.id);
}}>
Delete
</button>

</div>

)}

</li>

))}
</ul>

</div>

))}

</div>

) : (

<ul>
{visibleCustomers
.filter(c =>
search === "" ||
c.name.toLowerCase() === search.toLowerCase()
)
.map((c) => (

<li
key={c.id}
className="customer-item"
onClick={() => setSelectedCustomer(c)}
>

<span>
{c.name} : {c.balance} $
</span>

<div className="customer-actions">

<button onClick={(e) => {
e.stopPropagation();
addBalance(c.id);
}}>
Deposit
</button>

<button onClick={(e) => {
e.stopPropagation();
withdrawBalance(c.id);
}}>
Withdraw
</button>

<button onClick={(e) => {
e.stopPropagation();
editBalance(c.id);
}}>
Edit
</button>

<button onClick={(e) => {
e.stopPropagation();
deleteCustomer(c.id);
}}>
Delete
</button>

</div>

</li>

))}
</ul>

)}

{selectedCustomer && (
<div className="modal-overlay">

<div className="modal-box">

<h2>{selectedCustomer.name}</h2>

<h3>Balance: {selectedCustomer.balance} $</h3>

<h3>Transactions</h3>

<ul>
{selectedCustomer.transactions.map((t, index) => (
<li key={index}>
{t.type === "deposit"
? "➕"
: t.type === "withdraw"
? "➖"
: "✏️"}
{t.amount} $ - {t.date}
</li>
))}
</ul>

<button
className="modal-close"
onClick={() => setSelectedCustomer(null)}
>
Close
</button>

</div>

</div>
)}

<h3 className="total-box">
Total Balance: {total} $
</h3>

</div>
);
}











