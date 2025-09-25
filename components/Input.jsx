import React from 'react'

const Input = ({label, id, name, value, handleChange, type, error}) => {
  return (
    <>
      <div className="input-container">
          <label htmlFor={id}>{label}</label>
          <input
          type={type}
            id={id}
            name={name}
            value={value}
            onChange={handleChange}
          />
          <p className="error">{error}</p>
        </div>
    </>
  )
}

export default Input
