import React from 'react'

const Select = ({label, id, name, value, handleChange, defaultOption, options, error}) => {
  return (
    <>
      <div className="input-container">
          <label htmlFor={id}>{label}</label>
          <select
            id={id}
            name={name}
            value={value}
            onChange={handleChange}
          >{
            defaultOption && (
                <option hidden>{defaultOption}</option>
            )
          }
            {options?.map((option,id)=>(<option key={id} value={option}>{option}</option>))}
          </select>
          <p className="error">{error}</p>
        </div>
    </>
  )
}

export default Select
