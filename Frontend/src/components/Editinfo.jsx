import { useState, useContext,useRef } from 'react';
import { Link, useNavigate } from "react-router-dom";
import { Todoitemstore } from "../store/todo_item_store";

function Editform(){
  const navigate =useNavigate();
  let {userdata,Updateuser} = useContext( Todoitemstore);
      const firstnameRef = useRef();
      const lastnameRef = useRef();
      const emailRef = useRef();
      const citystateRef = useRef();
      const genderRef = useRef();

      async function handleuseredit(e) {
        e.preventDefault();
        const formdata={
            firstname: firstnameRef.current.value,
            lastname: lastnameRef.current.value,
            email: emailRef.current.value,
            citystate: citystateRef.current.value,
            gender: genderRef.current.value
        };
       const result = await Updateuser(formdata);
       if(!result.success){
        alert(result.message);
        return;
       } 
        alert(result.message);
        navigate("/account");
    }

    return<>
    <div className="regiscon">
        <center>EDIT</center>
    <form className="row g-3" onSubmit={handleuseredit}>
  <div className="col-md-6">
    <label className="form-label">First Name</label>
    <input type="text" className="form-control" id="inputEmail4" defaultValue={userdata?.firstname} ref={firstnameRef} required/>
  </div>
  <div className="col-md-4">
    <label className="form-label">Last Name</label>
    <input type="text" className="form-control" id="inputPassword4" defaultValue={userdata?.lastname} ref={lastnameRef} required/>
  </div>
  <div className="col-10">
    <label className="form-label">Email</label>
    <input type="email" className="form-control" id="inputAddress" defaultValue={userdata?.email} ref={emailRef} required/>
  </div>
  <div className="col-md-6">
    <label className="form-label">City, State</label>
    <input type="text" className="form-control" id="inputCity" defaultValue={userdata?.citystate} ref={citystateRef} required/>
  </div>
  <div className="col-md-2">
    <label className="form-label">Gender</label>
    <input type="text" className="form-control" id="inputZip" defaultValue={userdata?.gender} ref={genderRef} required/>
  </div>
  <div className="col-12">
    <button type="submit" className="button">Submit</button>
  </div>
</form>
</div>
    </>
}

export default Editform;