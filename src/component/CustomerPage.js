import { useEffect, useState } from "react";
import "./customerpage.css";

export default function CustomerPage(){

const [customer,setCustomer] = useState(null)
const [customers,setCustomers] = useState([])
const [requests,setRequests] = useState([])

useEffect(()=>{

const current =
JSON.parse(localStorage.getItem("currentUser"))

setCustomer(current)

const storedCustomers =
JSON.parse(localStorage.getItem("customers")) || []

setCustomers(storedCustomers)

const storedRequests =
JSON.parse(localStorage.getItem("requests")) || []

setRequests(storedRequests)

},[])



const sendRequest = (type) => {

const amount = prompt("Enter amount")

if(!amount || isNaN(amount)) return

const newRequest = {
id: Date.now(),
customerEmail: customer.email,
customerName: customer.name,
company: customer.company,
type: type,
amount: Number(amount),
status: "pending",
date: new Date().toLocaleString()
}

const updated = [...requests,newRequest]

setRequests(updated)

localStorage.setItem(
"requests",
JSON.stringify(updated)
)

alert("Request sent")

}



const myCustomer = customers.find(
c => c.email === customer?.email
)



const handleLogout = () => {

localStorage.removeItem("isLoggedIn")
localStorage.removeItem("currentUser")

window.location.reload()

}



return(
<div className="customer-container">

<div className="customer-card">

<h2 className="customer-title">
Customer Dashboard
</h2>



<div className="customer-info">
<div>Email</div>
<div>{customer?.email}</div>
</div>



<div className="customer-info">
<div>Company</div>
<div>{customer?.company}</div>
</div>



<div className="customer-info">
<div>Balance</div>
<div>{myCustomer?.balance || 0} $</div>
</div>



<div className="customer-actions">

<button
className="deposit-btn"
onClick={()=>sendRequest("deposit")}
>
Request Deposit
</button>



<button
className="withdraw-btn"
onClick={()=>sendRequest("withdraw")}
>
Request Withdraw
</button>

</div>



<h3 className="transaction-title">
My Transactions
</h3>



{myCustomer?.transactions?.length === 0 && (

<div className="empty-box">
No transactions yet
</div>

)}



<ul className="transaction-list">

{myCustomer?.transactions?.map((t,i)=>(

<li key={i}>

<span>
{t.type} - {t.amount}$ 
</span>

<span>
{t.date}
</span>

</li>

))}

</ul>





<h3 className="request-title">
My Requests
</h3>



{requests.filter(
r => r.customerEmail === customer?.email
).length === 0 && (

<div className="empty-box">
No requests yet
</div>

)}



<ul className="request-list">

{requests
.filter(
r => r.customerEmail === customer?.email
)
.map(r=>(

<li key={r.id}>

<span>
{r.type} - {r.amount}$
</span>

<span className={`request-status ${r.status}`}>
{r.status}
</span>

</li>

))}

</ul>



<button
className="logout-btn"
onClick={handleLogout}
>
Logout
</button>

</div>

</div>
)

}