import { createContext, useState, useEffect } from "react";

export let Todoitemstore = createContext([]);


export function Todoprovider({children}){
    const [todoitems,settodoitems] = useState([]);
    const [isloggedin,setisloggedin] = useState(false);
    const [userdata,setuserdata] = useState(null);



   useEffect(()=>{
     const Checkauth = async()=>{
        const response=await
      fetch(`${import.meta.env.VITE_API_URL}/check-auth`, {credentials: "include"});
      if(response.ok){
        const data = await response.json();
        setisloggedin(data.isloggedin);
        setuserdata(data.user);
      }
        else{
          setisloggedin(false);
        }
      }
    Checkauth();
  },[]); 




   useEffect(()=>{
     const fetchtodos = async()=>{
      const response=await
      fetch(`${import.meta.env.VITE_API_URL}/todo`, {credentials: "include"});
      const data = await response.json();
      if (response.ok) {
            settodoitems(data);
        } else {
            alert(data.message);
            settodoitems([]);
        }
    }
    fetchtodos();
  },[]);



  let addnewitem = async(formdata)=>{
    let response = await fetch(`${import.meta.env.VITE_API_URL}/todo`,
      {
      method:"POST",
      credentials: "include",
      headers:{
        "Content-Type":"application/json"
      },
      body: JSON.stringify(formdata),
    });
    const data=await response.json();
    if(!response.ok){
      return{
        success:false,
        message:data.message,
      };
    }
     settodoitems((currval)=>[...currval,data]);
     return{
        success:true,
     }
  };


  
  let deleteitem=async(todoid)=>{
    await fetch(`${import.meta.env.VITE_API_URL}/todo/${todoid}`,
      {
      method:"DELETE",
      credentials: "include"
      });
    settodoitems((currItems)=>
    currItems.filter((item)=>item._id !==todoid));
  };



  let updateitem= async(id, completed)=>{
    let newstatus=!completed;
    const response=await fetch(`${import.meta.env.VITE_API_URL}/todo/${id}`,
      {
      method:"PUT",
      credentials: "include",
      headers:{
        "Content-Type":"application/json"
      },
      body: JSON.stringify({
        id,
        completed:newstatus}),
    });
     const data=await response.json();
     settodoitems((preItems)=>
    preItems.map((item)=>item._id === data._id ? data : item));
  };


    async function Registeruser(formdata) {
        const res = await fetch(`${import.meta.env.VITE_API_URL}/registration`,
          {
            method:"POST",
            headers:{ "Content-Type":"application/json"},
            body: JSON.stringify(formdata),
        });
        const data = await res.json();
        console.log(data);
        if(!res.ok){
        return{
         success:false,
         message:data.errors.map(err=>err.msg).join("\n"),
      };
    }
     return{
        success:true,
        message:data.message,
     }
    }



    async function Loginuser(formdata){
         const res = await fetch(`${import.meta.env.VITE_API_URL}/login`,{
            method:"POST",
            credentials: "include",
            headers:{ "Content-Type":"application/json"},
            body: JSON.stringify(formdata),
        });
        const data = await res.json();
        if(res.ok){
          setisloggedin(true);
          setuserdata(data.user);
          return {
            success:true,
            message:data.message,
          }
        }else{
          return{
            success:false,
            message:data.message,
     };
        }
    }



    async function Updateuser(formdata) {
        const res = await fetch(`${import.meta.env.VITE_API_URL}/edit-info`,
          {
            method:"PUT",
            credentials: "include",
            headers:{ "Content-Type":"application/json"},
            body: JSON.stringify(formdata),
        });
        const data = await res.json();
        if(!res.ok){
        return{
         success:false,
         message:data.errors.map(err=>err.msg).join("\n"),
      };
    }
    setuserdata(data.user);
     return{
        success:true,
        message:data.message,
     }
    }



  async function handlelogout() {
         const res = await fetch(`${import.meta.env.VITE_API_URL}/logout`,{
            method:"POST",
            credentials: "include",
        });
        const data = await res.json();
        if(res.ok){
            setisloggedin(false);
            return{
                success:true,
                message:data.message,
            };
        }
            return{
                success:true,
                message:data.message,
            }
    }

    return <Todoitemstore.Provider value={{todoitems, isloggedin,userdata, setisloggedin, addnewitem, deleteitem, updateitem, Registeruser, Loginuser, Updateuser, handlelogout}}>{children}</Todoitemstore.Provider>
}