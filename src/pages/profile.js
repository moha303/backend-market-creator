import axios from "axios";
import { URL } from "../component/global";
import { toast ,ToastContainer } from "react-toastify";
import "../style/profile.css"
import { useEffect, useRef, useState } from "react";
import menu from "../icons/menu.png"
import { useNavigate } from "react-router-dom";
export default function Profile(){ 
  const [pages,setpages] = useState([])
  const [usr,setusr] = useState({}); 
   const [clicked,setClicked] = useState(0);
   const cl = useRef(0)
   const [pgloading,setPgLoading] = useState(false)
   const Navigate = useNavigate()
    useEffect(() => {
    const getUser = async () => {
      try {
        const token = localStorage.getItem("token");
        const res = await axios.get(URL + "/usr", {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });
        console.log("ok ",res.data.usr_id)
        setusr(prev => ({
          ...prev,
          id: res.data.usr_id 
        }));
      } catch (error) {
        console.log(error.response.data || "Error getting user");
      }
    };
    getUser();
  }, []);
useEffect(()=>{
  if (!usr.id) return;
  const getPages = async ()=>{
    try{
      setPgLoading(true);
      const token = localStorage.getItem("token");
  const res = await axios.get(URL + "/getpg",{
    headers: {
          Authorization: `Bearer ${token}`,
        },
     params: {
    id: usr.id,
  },
  })
  console.log(res.data)
  setpages(res.data);
}
  catch(error){
   console.log("pages", error.response.data);
  }
  finally{
    setPgLoading(false);
  }
}
getPages();
},[])
useEffect(()=>{
  if (!usr.id) return;
  const getPages = async ()=>{
    try{
      setPgLoading(true);
      const token = localStorage.getItem("token");
  const res = await axios.get(URL + "/getpg",{
    headers: {
          Authorization: `Bearer ${token}`,
        },
     params: {
    id: usr.id,
  },
  })
  localStorage.setItem("nav","show")
  console.log(res.data)
  setpages(res.data);
}
  catch(error){
   console.log("pages", error.response.data);
  }
  finally{
    setPgLoading(false);
  }
}
getPages();
},[clicked,usr.id,cl.current])

 
  const [form, setForm] = useState({name:'',desc:''})
  const id = useRef(null);
  const [showMenu , setShowMenu] = useState(false)
  const [show , setshow] = useState(false);
  const handlechange = (e) => {
    const { name, value } = e.target;
    console.log(value)
    setForm({ ...form, [name]: value });
  };

  const handlesubmit = async () =>{
    if(form.name.length >0 && form.desc.length >0 ){
      const token = localStorage.getItem("token");
      const rep = await axios.post(URL + '/addpg', {
  name: form.name,
  desc: form.desc,
  user: usr.id
}, {
  headers: {
    authorization: `Bearer ${token}`
  }
});
toast.success("Page Added Successfully")
    }
  }
  const handlecancel = () =>{
    setForm({name:"",desc:""})
  }
  const handledelete = async ()=>{
    try{
    const token = localStorage.getItem("token");
      
      const rep = await axios.delete(URL + '/deletepg', {
  data: {
    id: id.current
  },
  headers: {
    Authorization: `Bearer ${token}`
  }
});

    
  }
catch(error){
  console.log(error.response.data.message)
}
}

    return(<div className="dashboard">
      <aside className={`sidebar ${showMenu ? "show" : ""}`}>
        <div className="MenuButton" onClick={() => setShowMenu(!showMenu)}><img src={menu} /></div>
        <h2>Your Profile</h2>
        <nav>
          
          <a href="/">Dashboard</a>
          <a href="/">Templates</a>
          <a href="/">Analytics</a>
          <a href="/">Settings</a>
        </nav>
      </aside>

      <main className="mainContent">
        <div className="topBar">
          <h1>My Websites</h1>
        </div>

        <div className="pagesGrid">
          <div className="createCard" onClick={()=>{setshow(true)}}>
            <div className="plusIcon">+</div>
            <h3>Create New Website</h3>
          </div>
          {show&&(<div className="modal-overlay">
  <div className="modal-container">
    <h2 className="modal-title">Create New Page</h2>
    
    <div className="form-group">
      <label className="form-label">Page Name</label>
      <input type="text" name="name" onChange={handlechange} value={form.name} className="form-input" placeholder="Enter page name" />
    </div>
    
    <div className="form-group">
      <label className="form-label">Description</label>
      <textarea rows="4" name="desc" className="form-textarea" value={form.desc} onChange={handlechange} placeholder="Enter page description" />
    </div>
    <ToastContainer
        position="top-right"
        autoClose={3000}
        theme="light"
      />
    <div className="modal-buttons">
      <button className="btn-secondary" onClick={()=>{setshow(false);handlecancel()}}>Close</button>
      <button className="btn-primary" onClick={()=>{handlesubmit();setClicked(clicked+1);setshow(false);handlecancel();window.location.reload()}}>Create</button>
    </div>
  </div>
</div>)}
          
          {pages.map((page) => (
            <div className="websiteCard"  key={page.id}>
              <div className="delete"></div>
              <div className="thumbnail"></div>
              <h3>{page.name_page}</h3>
              <p>{page.desc_page}</p>
              <div style={{display:"flex"}}><button className="btn-primary" onClick={()=>{localStorage.setItem("page",JSON.stringify({"page":page , "data":false})) ; Navigate("/editor")}}>Edit</button><button className="ok" style={{backgroundColor:"red",}} onClick={()=>{id.current = page.id_page; handledelete() ;window.location.reload()}}>delete</button></div>
            </div>
          ))}
        </div>
      </main>
    </div>)
}