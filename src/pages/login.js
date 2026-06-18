import { color } from "framer-motion";
import { useState } from "react";
import web from "../images/websiteimg.png"
import axios from "axios";
import { URL } from "../component/global";
import { ToastContainer, toast } from 'react-toastify';
import { useNavigate } from "react-router-dom";
import { Navigate } from "react-router-dom";
import "../style/login.css"
export default function Login(){
  const [showlg,setshowlg] = useState(true);
  const [error,seterror] = useState({});
  localStorage.setItem("nav","show")
  const navigate = useNavigate();
  const [formvalue, setvalue] = useState({
    fullname: "",
    age: "",
    gender:"",
    email: "",
    password: "",
    confpassword: "",
  });
   const [submit, setsubmit] = useState(false);
  const validate = (values) => {
    const errors = {};
    if (
      !values.fullname ||
      values.fullname.length < 10 ||
      values.fullname.indexOf(" ") == -1
    ) {
      errors.fullName = "username is not valied";
    }
    if (
      !values.age ||
      values.age.length == 0 ||
      values.age < 14 ||
      isNaN(values.age)
    ) {
      errors.age = "age should be +14";
    }
    if(values.gender !="M" && values.gender != "F"){
      errors.gender = "select ur gender";
    }
    if (
      !values.email ||
      values.email.length < 12 ||
      values.email.indexOf("@") == -1 ||
      values.email.indexOf(".") == -1 ||
      values.email.indexOf("@") != values.email.lastIndexOf("@") ||
      values.email.lastIndexOf(".") < values.email.indexOf("@")
    ) {
      errors.email = "email be like example@katha.tn";
    }
    if (!values.password || values.password.length < 8) {
      errors.pass = "password contain minumum 8 caractere";
    }
    if (
      (values.password.toUpperCase() == values.password ||
        values.password.toLowerCase() == values.password) &&
      values.password.length >= 8
    ) {
      errors.pass = "password must be 1 upper , lower car and 1 number";
    }
    if (!values.confpassword || values.confpassword != values.password) {
      errors.passauth = "password authuficationis not valid";
    }
    return errors;
  };
  const handlesubmit = async (e) => {
  e.preventDefault();
  const validErrors = validate(formvalue);
  seterror(validErrors);
  if (validErrors.email != null || validErrors.pass != null) {
    toast.error("password or email not validate",{position:"top-center"})
      return ;
  }
  toast.success(formvalue.email+formvalue.password);
  try {
    const res = await axios.post(
      URL + "/usrlg",
      {
        email: formvalue.email,
        password: formvalue.password,
      }
    );

    const data = res.data;

    localStorage.setItem(
      "token",
      data.token
    );

    toast.success("Login successful");

    navigate("/market");
    window.location.reload();
  } catch (err) {
    console.error(err);

    toast.error(
      err.response?.data?.message ||
        "Invalid email or password"
    );
  }
};
  const handlesubmitreg = async (e) => {
  e.preventDefault();

  const validErrors = validate(formvalue);

  seterror(validErrors);

  if (Object.keys(validErrors).length > 0) {
    Object.values(validErrors).forEach((msg) =>
      toast.error(msg,{position:"top-center"})
    );
    
    return;
  }
  try {
    
    setsubmit(true);

    await axios.post(
      URL + "/usr",
      formvalue
    );
    toast.success(
      "Account created successfully"
    );
    setshowlg(false);
  } catch (err) {

    toast.error(
      err.response?.data?.error || err.message
    );
  } finally {
    setsubmit(false);
  }
};
  const handleCancel = () => {
    setvalue({
      fullName: "",
      number: "",
      email: "",
      pass: "",
      passauth: "",
    });
    seterror({});
    toast.success("Form cleared");
  };
  const handlechange = (e) => {
    const { name, value } = e.target;
    console.log(value)
    setvalue({ ...formvalue, [name]: value });
  };
    return(<div className="login">
      <div className="imagespace">
        <img src={web}/>
      </div>
      <div className="logsign">
      {showlg?(<form className="register">
        <div>
          <label>FullName</label>
          <input type="text" name="fullname" id="fullname" value={formvalue.fullname} onChange={handlechange} />
        </div>
        <div>
          <label>Age</label>
          <input type="text" name="age" id="age" value={formvalue.age} onChange={handlechange} />
        </div>
        <div>
          <label>Gender:</label>
          <select name="gender" id="gender" onChange={handlechange}>
            <option value="">select you gender</option>
            <option value="M">M</option>
            <option value="F">F</option>
          </select>
        </div>
        <div>
          <label>Email</label>
          <input type="mail" name="email" id="email" value={formvalue.email} onChange={handlechange} />
        </div>
        <div>
          <label>Password</label>
          <input type="password" name="password" id="password" value={formvalue.password} onChange={handlechange} />
        </div>
        <div>
          <label>Confirm Password</label>
          <input type="password" name="confpassword" id="confpassword" value={formvalue.confpassword} onChange={handlechange} />
        </div>
        <div>
          Do You Have An Account <a onClick={()=>{setshowlg(false)}} style={{cursor:"pointer",color:"blue"}}>Sign In</a> ?
        </div>
        <div><button type="submit" onClick={handlesubmitreg}>Register</button><button type="reset" onClick={handleCancel}>Cancel</button></div>

      </form>):(
        <form className="log">
          <div>
          <label>Email</label>
          <input type="mail" name="email" id="mail" value={formvalue.email} onChange={handlechange}/>
        </div>
        <div>
          <label>Password</label>
          <input type="password" name="password" id="pass" value={formvalue.password} onChange={handlechange} />
        </div>
        <div>Don't have an account <a style={{cursor:"pointer",color:"blue"}} onClick={()=>{setshowlg(true)}}>Register</a> ?</div>
        <div><button type="submit" onClick={handlesubmit} >sign in</button><button type="reset" onClick={handleCancel}>Cancel</button></div>
        </form>
      )}
      <ToastContainer
        position="top-right"
        autoClose={3000}
        theme="light"
      />
      </div>
    </div>);
}