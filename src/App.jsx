import "./App.css"
import ExpenseForm from '../components/ExpenseForm'
import ExpenseTable from '../components/ExpenseTable'
import { useState } from "react";
import { useLocalStorage } from "../hooks/useLocalStorage";
const App = () => {
  const [inputData, setInputData] = useLocalStorage("inputData",{
    title: "",
    category: "",
    amount: "",
  });
  const [editingId, setEditingId] = useLocalStorage("editingId","");
  return (
    <>
     <main>
      <h1>Track Your Expense</h1>
      <div className="expense-tracker">
       <ExpenseForm inputData={inputData} setInputData={setInputData} editingId={editingId} setEditingId={setEditingId} />
        <ExpenseTable  setInputData={setInputData} setEditingId={setEditingId} />
      </div>
    </main>
    </>
  )
}

export default App
