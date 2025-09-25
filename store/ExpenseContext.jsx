import { createContext, useState } from "react";
import expensesData from "../expensesData";
import { useLocalStorage } from "../hooks/useLocalStorage";

export const ExpenseContext  = createContext();

export const ExpenseProvider = ({children}) =>{
    const [expenses, setExpenses] = useLocalStorage("expenses",expensesData)
    return <>
    <ExpenseContext.Provider value={[expenses, setExpenses]}>
        {children}
    </ExpenseContext.Provider>
    </>
}