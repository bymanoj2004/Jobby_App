import './index.css'

const FiltersGroup = props => {
  const renderEmploymentTypesList = () => {
    const {employmentTypesList} = props

    return employmentTypesList.map(eachType => {
      const {changeEmploymentId} = props
      const onChangeEmploymentType = event => {
        changeEmploymentId(event.target.id)
      }

      return (
        <li className="filter-item" key={eachType.employmentTypeId}>
          <input
            type="checkbox"
            className="checkbox-input"
            id={eachType.employmentTypeId}
            onChange={onChangeEmploymentType}
          />
          <label htmlFor={eachType.employmentTypeId} className="filter-label">
            {eachType.label}
          </label>
        </li>
      )
    })
  }

  const renderSalaryRangesList = () => {
    const {salaryRangesList} = props

    return salaryRangesList.map(eachRange => {
      const {changeSalaryRange} = props
      const onChangeSalary = () => {
        changeSalaryRange(eachRange.salaryRangeId)
      }

      return (
        <li className="filter-item" key={eachRange.salaryRangeId}>
          <input
            type="radio"
            className="checkbox-input"
            id={eachRange.salaryRangeId}
            name="salary"
            onChange={onChangeSalary}
          />
          <label htmlFor={eachRange.salaryRangeId} className="filter-label">
            {eachRange.label}
          </label>
        </li>
      )
    })
  }

  return (
    <div className="filters-group-container">
      <h1 className="filter-heading">Type of Employment</h1>
      <ul className="filters-list">{renderEmploymentTypesList()}</ul>
      <hr className="horizontal-line" />
      <h1 className="filter-heading">Salary Range</h1>
      <ul className="filters-list">{renderSalaryRangesList()}</ul>
    </div>
  )
}

export default FiltersGroup
