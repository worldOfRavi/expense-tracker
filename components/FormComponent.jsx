import React, { useRef } from 'react'
import { useState } from 'react'

const FormComponent = () => {
    const [inputs, setInputs] = useState({
        username:"",
        email:"",
        password:""
    })

    // const handleChange = (e) =>{
        // const {name, value} = e.target;
        // setInputs((prev)=>({...prev, [name]:value}))


    // }

    // handling form data using browser FormData API after submitting the data without any state
    // const handleSubmit = (e) =>{
    //     e.preventDefault();
    //     // console.log(inputs);
    //     const form = new FormData(e.target);
    //     const data = Object.fromEntries(form.entries());
    //     console.log(data);
    // }

    // handling form data using browser FormData API after submitting the data with react state
    const handleSubmit = (e) =>{
      e.preventDefault();
      const form = e.target.from;
      const formData = new FormData(form);
      const data = Object.fromEntries(formData.entries());
      console.log(data);
    }

    const myRef = useRef();
    console.log(myRef.current);
    
  return (
    <>
      <form onSubmit={handleSubmit}>
        <label htmlFor="username">Username</label>
        <input type="text" placeholder='Username' ref={myRef} id='username' name='username'  required />
        <br />
        <label htmlFor="email">Email</label>
        <input type="email" placeholder='Email' id='email' name='email'  required />
        <br />
        <label htmlFor="password">Password</label>
        <input type="password" name="password" id="password"   required />
        <button type="submit">Submit</button>
      </form>
    </>
  )
}

export default FormComponent
