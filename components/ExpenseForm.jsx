import { useContext, useEffect, useRef, useState } from "react";
import Input from "./Input";
import Select from "./Select";
import { ExpenseContext } from "../store/ExpenseContext";
import { useLocalStorage } from "../hooks/useLocalStorage";

const ExpenseForm = ({inputData, setInputData, editingId, setEditingId}) => {
  const [expenses, setExpenses] =  useContext(ExpenseContext);

  
  // const [inputData, setInputData] = useState({
  //   title: "",
  //   category: "",
  //   amount: "",
  //   // email:""
  // });

  const [inputError, setInputError] = useState({});

  // handleChange function
  const handleChange = (e) => {
    const { name, value } = e.target;
    setInputData((prevState) => ({
      ...prevState,
      [name]: value,
    }));
    setInputError({});
  };

  // validateConfig have all the required rules that a form need to have
  const validateConfig = {
    title:[
      {required:true, message:"Please Enter Title"},
      {minLen:3, message:"Title should be 5 character long"}
    ],
    category:[
      {required:true, message:"Please choose Category"},
    ],
    amount : [
      {required:true, message:"Please Enter Amount"},
    ],
    // email:[
    //   {required:true, message:"Please Enter Email"},
    //   {pattern:"/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/", message:"Please Enter Valid Email"}
    // ]
  }

  // validate function
  const validate = (formData) => {
    const errorData = {};
    Object.entries(formData).forEach(([key,value])=>{
      validateConfig[key].some((rule)=>{
        if(rule.required && !value){
          errorData[key] = rule.message
          return true
        }
        
        if(rule.minLen && value.length<3){
          errorData[key] = rule.message
        }

        if(rule.pattern && !rule.pattern.test(value)){
          errorData[key] = rule.message
        }
      })
    })
    setInputError(errorData);
    return errorData
  };

  // handleSubmit function
  const handleSubmit = (e) => {
    e.preventDefault();
    const validateResult = validate(inputData);
    if (Object.keys(validateResult).length) return;

// editing logic
if(editingId){
  setExpenses((prevExp) => prevExp.map((expense)=>expense.id === editingId ? {...expense,...inputData, id:editingId} : expense));
  setEditingId("")
  setInputData({
    title: "",
    category: "",
    amount: "",
  });
  return
}


    setExpenses((prevExp) => [
      ...prevExp,
      { ...inputData, id: crypto.randomUUID() },
    ]);
    setInputData({
      title: "",
      category: "",
      amount: "",
    });
  };
  
  // console.log("Radhe Radhe");
  

  // using useRef
  // const handleSubmit = (e) =>{
  //     e.preventDefault();
  //     let title = titleRef.current.value;
  //     let category = categoryRef.current.value;
  //     let amount = amountRef.current.value;
  //     setExpenses((prevExp)=>([
  //         ...prevExp,
  //         {title, category, amount, id:crypto.randomUUID()}
  //     ]))
  //     titleRef.current.value = "";
  //     categoryRef.current.value  = "";
  //     amountRef.current.value = "";
  // }

  // using FormData
  // const handleSubmit = (e) =>{
  //     e.preventDefault();
  //     const formData = new FormData(e.target);
  //     const data = Object.fromEntries(formData.entries());
  //     setExpenses((prevExp)=>[...prevExp, {...data, id:crypto.randomUUID()}]);
  //     e.target.reset(); // clears the input fields
  // }
  const options = ["grocery", "clothes", "bills", "education", "medicine"];
  return (
    <>
      <form className="expense-form" onSubmit={handleSubmit}>
        <Input
          label="Title"
          id="title"
          name="title"
          type="text"
          value={inputData.title}
          handleChange={handleChange}
          error={inputError?.title}
        />
        <Select
          label="Category"
          id="category"
          name="category"
          value={inputData.category}
          handleChange={handleChange}
          defaultOption="Select a category"
          options={options}
          error={inputError?.category}
        />
        <Input
          label="Amount"
          id="amount"
          name="amount"
          type="number"
          value={inputData.amount}
          handleChange={handleChange}
          error={inputError?.amount}
        />
        <button className="add-btn">{editingId ? "Save" : "Add"}</button>
      </form>
    </>
  );
};

export default ExpenseForm;
