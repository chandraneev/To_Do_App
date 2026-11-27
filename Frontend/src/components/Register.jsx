import { Link, useNavigate } from "react-router-dom";
import { useRef,useContext } from "react";
import { Todoitemstore } from "../store/todo_item_store";

function Registration(){
    const navigate =useNavigate();
    const {Registeruser} = useContext(Todoitemstore);
    const firstnameRef = useRef();
    const lastnameRef = useRef();
    const emailRef = useRef();
    const passwordRef = useRef();
    const citystateRef = useRef();
    const genderRef = useRef();

    async function handlesubreg(e) {
        e.preventDefault();
        const formdata={
            firstname: firstnameRef.current.value,
            lastname: lastnameRef.current.value,
            email: emailRef.current.value,
            password: passwordRef.current.value,
            citystate: citystateRef.current.value,
            gender: genderRef.current.value
        };
       const result = await Registeruser(formdata);
       if(!result.success){
        alert(result.message);
        return;
       } 
        alert(result.message);
        navigate("/login");
    }



    return<div className="regiscon">
    <form className="row g-3" onSubmit={handlesubreg}>
  <div className="col-md-6">
    <label className="form-label">First Name</label>
    <input type="text" className="form-control" id="inputEmail4" ref={firstnameRef} required/>
  </div>
  <div className="col-md-6">
    <label className="form-label">Last Name</label>
    <input type="text" className="form-control" id="inputPassword4" ref={lastnameRef} required/>
  </div>
  <div className="col-12">
    <label className="form-label">Email</label>
    <input type="email" className="form-control" id="inputAddress" placeholder="Enter Here" ref={emailRef} required/>
  </div>
  <div className="col-12">
    <label className="form-label">Password</label>
    <input type="password" className="form-control" id="inputAddress2" placeholder="Enter Here" ref={passwordRef} required/>
  </div>
  <div className="col-md-6">
    <label className="form-label">City, State</label>
    <input type="text" className="form-control" id="inputCity" ref={citystateRef} required/>
  </div>
  <div className="col-md-2">
    <label className="form-label">Gender</label>
    <input type="text" className="form-control" id="inputZip" ref={genderRef} required/>
  </div>
  <div className="col-12">
    <button type="submit" className="btn btn-primary" id="btnclr">Register</button>
  </div>
   <p>Already have a account?{" "}<Link to="/login" className="decor">Login</Link></p>
</form>
    </div>
}

export default Registration;