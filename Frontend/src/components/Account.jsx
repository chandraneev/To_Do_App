import { useState, useContext } from 'react';
import { Todoitemstore } from "../store/todo_item_store";
import { Link, useNavigate } from "react-router-dom";
import { MdAccountCircle } from "react-icons/md";
import { FaCircleInfo } from "react-icons/fa6";
import { FaUserEdit } from "react-icons/fa";
import { LuLogOut } from "react-icons/lu";

function Account(){
    const navigate =useNavigate();
    let {handlelogout,userdata} = useContext(Todoitemstore);

    async function Logoutbtn(){
    const result = await handlelogout();
    if(result.success){
      alert(result.message);
      navigate("/login");
      return;
    }
  };

    return<>
    <div className='outerdiv'>
      <div className='innerdiv' id="innerdivleftinfo">
        <div className='innerdiv1'id="upperdiv">
          <MdAccountCircle className='profilepic'/>
          <h3 className='welmsg1'>Hello,</h3>
          <h1 className='welmsg1'>{userdata?.firstname}</h1>
        </div>
        <div className='innerdiv1'>
          <ul className="list-group">
            <li className="list-group-item" id="lowerdiv1"><FaCircleInfo className='icon1'/>My Information</li>
            <li className="list-group-item" id="lowerdiv6" onClick={Logoutbtn}><LuLogOut className='icon1'/>Logout</li>
          </ul>
        </div>
      </div>
      <div className='innerdiv' id="innerdivrightacc">
        <div className="row g-3">
  <div className="col-md-6" id="information1">
    <label className="form-label" id="infoname1">First Name</label>
    <div className="userinfodiv">{userdata?.firstname}</div>
  </div>
  <div className="col-md-4" id="information2">
    <label className="form-label" id="infoname2">Last Name</label>
    <div className="userinfodiv">{userdata?.lastname}</div>
  </div>
  <div className="col-10" id="information4">
    <label className="form-label" id="infoname4">Email</label>
    <div className="userinfodiv">{userdata?.email}</div>
  </div>
  <div className="col-md-4" id="information8">
    <label className="form-label" id="infoname8">City, State</label>
    <div className="userinfodiv">{userdata?.citystate}</div>
  </div>
  <div className="col-md-2" id="information9">
    <label className="form-label" id="infoname9">Gender</label>
    <div className="userinfodiv">{userdata?.gender}</div>
  </div>
  <div className="col-12">
    <button className="button"><Link className="nav-link" to="/edit-info"><FaUserEdit className='icon2'/>Edit</Link></button>
  </div>
</div>
      </div>
    </div>
    </>
}

export default Account;