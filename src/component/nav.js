import "../App.css";
import { NavLink, useLocation, useNavigate } from "react-router-dom";
import { useState } from "react";
import { ToastContainer , toast } from "react-toastify";
import search from "../icons/search.png" ;
import search2 from "../icons/search2.png" ;
import { URL } from "./global";
import axios from "axios";
import bell from "../icons/bell.png"
import bell2 from "../icons/notification2.png" ;
import user from "../icons/user.png"
import user2 from "../icons/user2.png" ;
import { useEffect } from "react";
export default function Nav(){
    const [show,setshow] =useState(true);
    const [clicked,setclicked] = useState(false);
    const sh = localStorage.getItem("nav");
    const ok = useLocation();
    const navigate = useNavigate();
    const [usr,setusr] = useState({}); 
    try{
      useEffect(() => {
  const getUser = async () => {
    try {
      const token = localStorage.getItem("token");

      const res = await axios.get(URL + "/usr", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      console.log(res.data)
      
      setusr(prev => ({
  ...prev,
  email: res.data.email,
  fullname: res.data.Fullname
}));
      
      
      setshow(false)
    } catch (error) {
      console.log(error.reponse.data);
    }
  };
  
  getUser();
}, []);
    }
    catch(error){
      
    }
    
    return(
        <nav id="headline" style={{display:ok.pathname != "/editor" ?("flex"):("none")}}>
  <h1 id='roy'><span>Market</span> Creator</h1>
  {show?(<><ul>
    <li>
      <NavLink to='/'>HOME</NavLink>
    </li>
    <li id='bor'>
      <NavLink to='/about'>ABOUT</NavLink>
    </li>
    <li>
      <NavLink to='/contact'>CONTACT US</NavLink>
    </li>
  </ul>
  <div className='logbt'>
    <NavLink to='/login' onClick={() => setshow(true)}>sign in</NavLink>
  </div>
  </>):(<>
  <ul id="usrpf">
  <li>
      <NavLink to='/market'>MYPAGES</NavLink>
    </li>
    <li id='bor'>
      <NavLink to='/explore'>Explore</NavLink>
    </li>
    <li>
      <NavLink to='/help'>HELP</NavLink>
    </li>
    <li ><input type="text" className="searchInput" /> </li>
    <li><img src={search} style={{height:"5vh"}}/></li>
    <li ><img src={bell} style={{height:"7vh"}}/></li>
    
  </ul>
  <div className="userProfile" onClick={()=>{
    if(clicked){setclicked(false)}else{setclicked(true)}
  }}>
  <img src={user} className="userAvatar" />

  <div className="userInfo">
    <span>{usr.fullname}</span>
    <span>{usr.email}</span>
  </div>
  {clicked && (
    <div className="profileMenu">
      <p><span>FullName:</span><span>{usr.fullname}</span></p>
      <p><span>Email:</span><span>{usr.email}</span></p>

      <button
        onClick={() => {
          localStorage.removeItem("token");
          navigate('/');
          window.location.reload();
          
        }}
      >
        Sign Out
      </button>
    </div>
  )}
</div></>)}
</nav>
    )
}