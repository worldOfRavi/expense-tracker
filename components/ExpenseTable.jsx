import React, { useContext, useState } from 'react'
import { useFilter } from '../hooks/useFilter';
import ContextMenu from './ContextMenu';
import { ExpenseContext } from '../store/ExpenseContext';
const ExpenseTable = ({setInputData, setEditingId}) => {

     const [expenses, setExpenses] =  useContext(ExpenseContext);
    // here useFilter hook takes two argument 1st data and 2nd callack function, which specifies the property on the basis of which filter operation is to be done, here (data)=> data.category tells filter will be done by category.
    const [setQuery, filteredData] = useFilter(expenses, (data)=>data.category);
    const totalExpense = filteredData.length>0 ? filteredData.reduce((sum,expense)=>sum + parseFloat(expense.amount),0) 
    : 0;

  //  new thing that we need to know. when we use sort() method, it modify the original array too.
  // useState(()=>()=>{}) here an anonymous function returning another anonymous function.
const [sortCallback, setSortCallback] = useState(()=>()=>{});
// console.log(sortCallback);


    // contextmenu 
    const [menuPosition, setMenuPosition] = useState({});
    const [selectedId, setSelectedId] = useState();
    
  return (
    <>
    <ContextMenu menuPosition={menuPosition} setMenuPosition={setMenuPosition} selectedId={selectedId} setInputData={setInputData} setEditingId={setEditingId}/>
      <table className="expense-table" onClick={()=>{
        if(menuPosition.left){
          setMenuPosition({})
        }
      }}>
          <thead>
            <tr>
            <th className="amount-column">
                <div>
                  <span>Title</span>
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="10"
                    viewBox="0 0 384 512"
                    className="arrow up-arrow"
                    onClick={()=>setSortCallback(()=>(a, b) => a.title.localeCompare(b.title))}
                  >
                    <title>Ascending</title>
                    <path
                      d="M214.6 41.4c-12.5-12.5-32.8-12.5-45.3 0l-160 160c-12.5 12.5-12.5 32.8 0 45.3s32.8 12.5 45.3 0L160 141.2V448c0 17.7 14.3 32 32 32s32-14.3 32-32V141.2L329.4 246.6c12.5 12.5 32.8 12.5 45.3 0s12.5-32.8 0-45.3l-160-160z"
                    />
                  </svg>
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="10"
                    viewBox="0 0 384 512"
                    className="arrow down-arrow"
                    onClick={()=>setSortCallback(()=>(a, b) => b.title.localeCompare(a.title))}
                  >
                    <title>Descending</title>
                    <path
                      d="M169.4 470.6c12.5 12.5 32.8 12.5 45.3 0l160-160c12.5-12.5 12.5-32.8 0-45.3s-32.8-12.5-45.3 0L224 370.8 224 64c0-17.7-14.3-32-32-32s-32 14.3-32 32l0 306.7L54.6 265.4c-12.5-12.5-32.8-12.5-45.3 0s-12.5 32.8 0 45.3l160 160z"
                    />
                  </svg>
                </div>
              </th>
              <th>
                <select onChange={(e)=>setQuery(e.target.value.toLocaleLowerCase())}>
                  <option value="">All</option>
                  <option value="grocery">Grocery</option>
                  <option value="clothes">Clothes</option>
                  <option value="bills">Bills</option>
                  <option value="education">Education</option>
                  <option value="medicine">Medicine</option>
                </select>
              </th>
              <th className="amount-column">
                <div>
                  <span>Amount</span>
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="10"
                    viewBox="0 0 384 512"
                    className="arrow up-arrow"
                    onClick={()=>setSortCallback(()=>(a,b)=>a.amount-b.amount)}
                  >
                    <title>Ascending</title>
                    <path
                      d="M214.6 41.4c-12.5-12.5-32.8-12.5-45.3 0l-160 160c-12.5 12.5-12.5 32.8 0 45.3s32.8 12.5 45.3 0L160 141.2V448c0 17.7 14.3 32 32 32s32-14.3 32-32V141.2L329.4 246.6c12.5 12.5 32.8 12.5 45.3 0s12.5-32.8 0-45.3l-160-160z"
                    />
                  </svg>
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="10"
                    viewBox="0 0 384 512"
                    className="arrow down-arrow"
                    onClick={()=>setSortCallback(()=>(a,b)=>b.amount-a.amount)}
                  >
                    <title>Descending</title>
                    <path
                      d="M169.4 470.6c12.5 12.5 32.8 12.5 45.3 0l160-160c12.5-12.5 12.5-32.8 0-45.3s-32.8-12.5-45.3 0L224 370.8 224 64c0-17.7-14.3-32-32-32s-32 14.3-32 32l0 306.7L54.6 265.4c-12.5-12.5-32.8-12.5-45.3 0s-12.5 32.8 0 45.3l160 160z"
                    />
                  </svg>
                </div>
              </th>
            </tr>
          </thead>
          <tbody>
            {
                filteredData.length>0 && filteredData.sort(sortCallback).map((expense)=>(
                     <tr key={expense.id} onContextMenu={(e)=>{
                      e.preventDefault()
                      setMenuPosition({
                        left:e.clientX + 8,
                        top:e.clientY + 4
                      })
                      setSelectedId(expense.id)
                     }}>
                    <td>{expense.title}</td>
                    <td>{expense.category}</td>
                    <td>${expense.amount}</td>
                  </tr>
                ))
            }
            <tr>
              <th>Total</th>
              <th className='clear-sort' onClick={()=>setSortCallback(()=>()=>{})}>Clear Sort</th>
              <th>${totalExpense}</th>
            </tr> 
          </tbody>
        </table>
    </>
  )
}

export default ExpenseTable
