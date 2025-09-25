import React, { useContext } from 'react'
import { ExpenseContext } from '../store/ExpenseContext';

const ContextMenu = ({menuPosition, setMenuPosition, selectedId, setInputData, setEditingId}) => {
   const [expenses, setExpenses] =  useContext(ExpenseContext);

  //  handleEdit function
  const handleEdit = (e) =>{
    setMenuPosition({});
    setEditingId(selectedId)
      const {title, category, amount} = expenses.find((expense)=>expense.id === selectedId);
      setInputData({title, category, amount})
  }
   
  if(!menuPosition.left) return

  return (
    <>
        <div className="context-menu" style={{...menuPosition}}>
            <div onClick={handleEdit}>Edit</div>
            <div onClick={(e)=>{
              setMenuPosition({})
              setExpenses((prevExpenses)=>prevExpenses.filter((expense)=>expense.id !== selectedId))
              }}>Delete</div>
        </div> 
    </>
  )
}

export default ContextMenu
