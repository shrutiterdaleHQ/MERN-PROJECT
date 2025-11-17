import React, { Component } from 'react'

const FormRow = ({name, id, type, defaultValue, labelText, required,onChange}) => {
    return (
        <div>
        <label htmlFor={name} className='form-label'>{labelText}</label>
        <input className='form-input' 
        name={name}
        id={id}
        type={type}
        onChange={onChange}
        defaultValue={defaultValue  || ''}
        required= {required}
        ></input>
         </div>
    )
}

export default FormRow;