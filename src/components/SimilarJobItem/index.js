import {BsFillBriefcaseFill, BsStarFill} from 'react-icons/bs'
import {MdLocationOn} from 'react-icons/md'
import './index.css'

const SimilarJobItem = props => {
  const {jobDetails} = props
  const {
    companyLogoUrl,
    employmentType,
    jobDescription,
    location,
    rating,
    title,
  } = jobDetails

  return (
    <li className="similar-job-item">
      <div className="similar-job-logo-title-container">
        <img
          src={companyLogoUrl}
          alt="similar job company logo"
          className="similar-job-logo"
        />
        <div className="similar-job-title-rating-container">
          <h1 className="similar-job-title">{title}</h1>
          <div className="similar-job-rating-container">
            <BsStarFill className="similar-job-rating-icon" />
            <p className="similar-job-rating-text">{rating}</p>
          </div>
        </div>
      </div>
      <h1 className="similar-job-description-heading">Description</h1>
      <p className="similar-job-description">{jobDescription}</p>
      <div className="similar-job-location-employee-container">
        <div className="similar-job-location-container">
          <MdLocationOn className="similar-job-location-icon" />
          <p className="similar-job-location-label">{location}</p>
        </div>
        <div className="similar-job-employee-container">
          <BsFillBriefcaseFill className="similar-job-brief-case-icon" />
          <p className="similar-job-employee-label">{employmentType}</p>
        </div>
      </div>
    </li>
  )
}

export default SimilarJobItem
