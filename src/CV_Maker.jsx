import { useState } from 'react'
import './CV_Maker.css'
import Button from './components/Button.jsx';
import Input from './components/Input.jsx';
import Label from './components/Label.jsx';

function CV_Maker() {
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [disabled, setDisabled] = useState(true);
  const [hidden, setHidden] = useState(true);
  const [submitted, setSubmitted] = useState(false);
  const [currentJob, setCurrentJob] = useState(false);
  const [companyName, setCompanyName] = useState("");
  const [jobPosition, setJobPosition] = useState("");
  const [responsabilities, setResponsabilities] = useState("");
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");
  const [schoolName, setSchoolName] = useState("");
  const [schoolStartDate, setSchoolStartDate] = useState("");
  const [schoolEndDate, setSchoolEndDate] = useState("");
  const [titleStudy, setTitleStudy] = useState("");

  const handleEditClick = () => {
    setDisabled(!disabled);
    setHidden(!hidden);
  };

  const handleSaveClick = () => {
    setDisabled(!disabled);
    setHidden(!hidden);
  };

  const handleSubmitClick = () => {
    if (confirm("Are you sure you want to submit your CV?"))
    {
      setSubmitted(!submitted);
      setDisabled(!disabled);
    }
  };

  return (
    <>
      <h1>Welcome to CV Maker</h1>
      <br />
      <hr />
      <br />
      <div className='personal_info'>
        <h3>Personal Information</h3>
        <div>
          <Label text="Full Name:" id="fullName" />
          <Input type="text" placeholder="Full Name" id="fullName" value={fullName} onChange={(e) => setFullName(e.target.value)} disabled={disabled} />
          <br />
          <Label text="Email Address:" id="email" />
          <Input type="email" placeholder="Email Address" id="email" value={email} onChange={(e) => setEmail(e.target.value)} disabled={disabled} />
          <br />
          <Label text="Phone Number:" id="phone" />
          <Input type="text" placeholder="Phone Number" id="phone" value={phone} onChange={(e) => setPhone(e.target.value)} disabled={disabled} />
        </div>
      </div>
      <br />
      <hr />
      <br />
      <div className='job_experience'>
        <h3>Educational Experience</h3>
        <div>
          <Label text="School Name:" id="schoolName" />
          <Input type="text" placeholder="School Name" id="schoolName" value={schoolName} onChange={(e) => setSchoolName(e.target.value)} disabled={disabled} />
          <br />
          <Label text="Title of study:" id="titleStudy" />
          <Input type="text" placeholder="Title of study" id="titleStudy" value={titleStudy} onChange={(e) => setTitleStudy(e.target.value)} disabled={disabled} />
          <br />
          <Label text="School Start Date:" id="schoolStartDate" />
          <Input type="date" placeholder="School Start Date" id="schoolStartDate" value={schoolStartDate} onChange={(e) => setSchoolStartDate(e.target.value)} disabled={disabled} />
          <br />
          <Label text="School End Date:" id="schoolEndDate" />
          <Input type="date" placeholder="School End Date" id="schoolEndDate" value={schoolEndDate} onChange={(e) => setSchoolEndDate(e.target.value)} disabled={disabled} />
        </div>
      </div>
      <br />
      <hr />
      <br />
      <div className='job_experience'>
        <h3>Job Experience</h3>
        <div>
          <Label text="Company Name:" id="companyName" />
          <Input type="text" placeholder="Company Name" id="companyName" value={companyName} onChange={(e) => setCompanyName(e.target.value)} disabled={disabled} />
          <br />
          <Label text="Job Position:" id="jobPosition" />
          <Input type="text" placeholder="Job Position" id="jobPosition" value={jobPosition} onChange={(e) => setJobPosition(e.target.value)} disabled={disabled} />
          <br />
          <Label text="Main Responsibilities:" id="responsabilities" />
          <Input type="text" placeholder="Main Responsibilities" id="responsabilities" value={responsabilities} onChange={(e) => setResponsabilities(e.target.value)} disabled={disabled} />
          <br />
          <Label text="Current Job:" id="currentJob" />
          <Input type="checkbox" placeholder="Current Job" id="currentJob" value={currentJob} onChange={(e) => setCurrentJob(e.target.checked)} disabled={disabled} />
          <br />
          <Label text="Start Date:" id="startDate" />
          <Input type="date" placeholder="Start Date" id="startDate" value={startDate} onChange={(e) => setStartDate(e.target.value)} disabled={disabled} />
          <br />
          <div hidden={currentJob}>
            <Label text="End Date:" id="endDate" />
            <Input type="date" placeholder="End Date" id="endDate" value={endDate} onChange={(e) => setEndDate(e.target.value)} disabled={disabled} />
          </div>
        </div>
      </div>
      <br />
      <hr />
      <br />
      <div className='buttons' hidden={submitted}>
        <Button color="#5bc1e6" text="Edit" handleClick={handleEditClick} />
        <Button color="#4ed879" text="Save" handleClick={handleSaveClick} hidden={hidden} />
        <Button color="#e78223ff" text="Submit" handleClick={handleSubmitClick} />
      </div>
    </>
  )
}

export default CV_Maker;