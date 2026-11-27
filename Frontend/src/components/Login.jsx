import { useNavigate, Link } from "react-router-dom";
import { useRef, useContext } from "react";
import { Todoitemstore } from "../store/todo_item_store";

function Login(){
    const navigate =useNavigate();
    const {Loginuser, setisloggedin} = useContext(Todoitemstore);
    const emailRef = useRef();
    const passwordRef = useRef();

    async function handlesublog(e) {
        e.preventDefault();
        const formdata={
            email: emailRef.current.value,
            password: passwordRef.current.value,
        };
        const result= await Loginuser(formdata);
        if(!result.success){
          alert(result.message);
          return;
        }
        setisloggedin(true);
        alert(result.message);
        navigate("/todo");
    }


    return<>
    <div className="logincon">
    <form onSubmit={handlesublog}>
  <div class="row mb-3">
    <label class="col-sm-2 col-form-label clr">Email</label>
    <div class="col-sm-10">
      <input type="email" class="form-control" id="inputEmail3" ref={emailRef} required/>
    </div>
  </div>
  <div class="row mb-3">
    <label class="col-sm-2 col-form-label clr">Password</label>
    <div class="col-sm-10">
      <input type="password" class="form-control" id="inputPassword3" ref={passwordRef} required/>
    </div>
  </div>
  <button type="submit" class="btn btn-primary" id="btnclr">Login</button>
</form>
    </div>
    <div className="forgotpass">
      <Link to="/forgot-password" className="decor">Forgot Password</Link>
    </div>
    </>
}

export default Login;