import { useEffect, useState } from "react";
import "./userpage.css";

export default function UserPage(){

const [user,setUser] = useState(null)
const [customers,setCustomers] = useState([])
const [requests,setRequests] = useState([])
const [selectedCustomer,setSelectedCustomer] = useState(null)
const [search,setSearch] = useState("")
const [posts,setPosts] = useState([])





const fetchPosts = async () => {

try{

const token = localStorage.getItem("token")

const response = await fetch(
"https://jsonplaceholder.typicode.com/posts",
{
headers:{
Authorization:`Bearer ${token}`
}
}
)

const data = await response.json()

setPosts(data.slice(0,5))

}catch(error){

console.log(error)

}

}






useEffect(()=>{

const data = JSON.parse(localStorage.getItem("currentUser"))
setUser(data)

const storedCustomers =
JSON.parse(localStorage.getItem("customers")) || []

setCustomers(storedCustomers)

const storedRequests =
JSON.parse(localStorage.getItem("requests")) || []

setRequests(storedRequests)

fetchPosts()

},[])



const saveCustomers = (data) => {
setCustomers(data)
localStorage.setItem("customers",JSON.stringify(data))
}


const saveRequests = (data) => {
setRequests(data)
localStorage.setItem("requests",JSON.stringify(data))
}



const approveRequest = (req) => {

const updatedCustomers = customers.map(c => {

if(c.email === req.customerEmail){

if(req.type === "withdraw" && (c.balance || 0) < req.amount){
alert("Insufficient balance")
return c
}

return{
...c,
balance:
req.type === "deposit"
? (c.balance || 0) + req.amount
: (c.balance || 0) - req.amount,

transactions:[
...(c.transactions || []),
{
type:req.type,
amount:req.amount,
date:new Date().toLocaleString()
}
]
}

}

return c
})

saveCustomers(updatedCustomers)

const updatedRequests =
requests.filter(r => r.id !== req.id)

saveRequests(updatedRequests)

}



const rejectRequest = (id) => {

const filtered = requests.filter(r => r.id !== id)

saveRequests(filtered)

}



const visibleCustomers = customers.filter(
c => c.company === user?.company
)



const companyRequests = requests.filter(
r => r.company === user?.company
)



const handleLogout = () => {

localStorage.removeItem("isLoggedIn");
localStorage.removeItem("currentUser");

window.location.reload();

};




return(
<div className="user-container">

<div className="user-card">

<h2 className="user-title">Bank Employee Dashboard</h2>

<div className="user-info">
<div className="user-label">Company</div>
<div className="user-value">{user?.company}</div>
</div>



<h3 className="requests-title">Customer Requests</h3>

<ul className="request-list">
{companyRequests.map(r=>(

<li key={r.id} className="request-item">

<span>
{r.customerEmail} wants {r.type} {r.amount}$
</span>

<div>

<button
onClick={()=>approveRequest(r)}
>
Approve
</button>

<button
onClick={()=>rejectRequest(r.id)}
>
Reject
</button>

</div>

</li>

))}
</ul>




<input
className="user-search"
placeholder="Search customer..."
value={search}
onChange={(e)=>setSearch(e.target.value)}
/>



<ul className="user-list">
{visibleCustomers
.filter(c =>
search === "" ||
c.name.toLowerCase().includes(search.toLowerCase())
)
.map(c=>(

<li
key={c.id}
className="user-customer"
onClick={()=>setSelectedCustomer(c)}
>

<div>
<strong>{c.name}</strong>
<br/>
Balance: {c.balance} $
</div>

</li>

))}
</ul>



<button
className="user-logout"
onClick={handleLogout}
>
Logout
</button>

</div>



{selectedCustomer && (

<div className="modal-overlay">

<div className="modal-card">

<h2>{selectedCustomer.name}</h2>

<h3>Balance: {selectedCustomer.balance} $</h3>

<h3>Transactions</h3>

<ul>
{selectedCustomer.transactions?.map((t,i)=>(

<li key={i}>
{t.type} - {t.amount}$ - {t.date}
</li>

))}
</ul>

<button onClick={()=>setSelectedCustomer(null)}>
Close
</button>

</div>

</div>

)}


<h3 className="requests-title">
API Data
</h3>

<ul className="request-list">

{posts.map(post=>(

<li
key={post.id}
className="request-item"
>

<span>{post.title}</span>

</li>

))}

</ul>



</div>
)

}