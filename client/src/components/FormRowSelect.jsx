
const FormRowSelect = ({name, id, type, defaultValue='' , labelText, entries,onChange}) => {
    return (
        <div className="form-row">
          <label htmlFor= {name} className='form-label'> { labelText || name} </label>
          <select 
            name= {name}
            className='form-select'
            id= {id}
            type= {type}
            onChange={onChange}
            defaultValue={defaultValue || ''}
          >
            {entries?.map((itemValue) => {
              return <option key={itemValue} value={itemValue}> {itemValue}</option>
})}
          </select>
          </div>

    )
}

export default FormRowSelect;