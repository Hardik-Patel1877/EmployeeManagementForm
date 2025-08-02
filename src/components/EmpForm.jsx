import React, { useState } from 'react';
import '../styles/EmpForm.css';
import '../styles/EmpTable.css';

const EmpForm = () => {
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    jobTitle: '',
    jobDescription: '',
    jobRole: ''
  });

  const [employeeList, setEmployeeList] = useState([]);
  const [editIndex, setEditIndex] = useState(null); // Track editing row

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (editIndex !== null) {
      const updatedList = [...employeeList];
      updatedList[editIndex] = formData;
      setEmployeeList(updatedList);
      setEditIndex(null);
    } else {
      setEmployeeList([...employeeList, formData]);
    }

    setFormData({
      firstName: '',
      lastName: '',
      jobTitle: '',
      jobDescription: '',
      jobRole: ''
    });
  };

  const handleEdit = (index) => {
    setFormData(employeeList[index]);
    setEditIndex(index);
  };

  const handleDelete = (index) => {
    const filteredList = employeeList.filter((_, i) => i !== index);
    setEmployeeList(filteredList);

   
    if (index === editIndex) {
      setFormData({
        firstName: '',
        lastName: '',
        jobTitle: '',
        jobDescription: '',
        jobRole: ''
      });
      setEditIndex(null);
    }
  };

  return (
    <>
      <div className='container'>
        <form onSubmit={handleSubmit}>
          <h2 className='heading-form'>{editIndex !== null ? 'Edit Employee' : 'Add Employee'}</h2>

          <label className='first-name'>First Name</label>
          <input
            type="text"
            name="firstName"
            value={formData.firstName}
            onChange={handleChange}
            required
          />

          <label className='last-name'>Last Name</label>
          <input
            type="text"
            name="lastName"
            value={formData.lastName}
            onChange={handleChange}
            required
          />

          <label className='job-title'>Job Title</label>
          <input
            type="text"
            name="jobTitle"
            value={formData.jobTitle}
            onChange={handleChange}
            required
          />

          <label className='job-dec'>Job Description</label>
          <textarea
            name="jobDescription"
            value={formData.jobDescription}
            onChange={handleChange}
            rows="3"
            required
          ></textarea>

          <label className='job-role'>Job Role</label>
          <input
            type="text"
            name="jobRole"
            value={formData.jobRole}
            onChange={handleChange}
            required
          />

          <button className='submit-btn' type="submit">{editIndex !== null ? 'Update' : 'Submit'}</button>
        </form>
      </div>

      {employeeList.length > 0 && (
        <div className='emp-list'>
          <h3 className='heading-list'>Employee List</h3>
          <table border="1" cellPadding="10">
            <thead className='table-headind'>
              <tr>
                <th>First Name</th>
                <th>Last Name</th>
                <th>Job Title</th>
                <th>Job Description</th>
                <th>Job Role</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody className='table-body'>
              {employeeList.map((emp, index) => (
                <tr key={index}>
                  <td>{emp.firstName}</td>
                  <td>{emp.lastName}</td>
                  <td>{emp.jobTitle}</td>
                  <td>{emp.jobDescription}</td>
                  <td>{emp.jobRole}</td>
                  <td>
                    <button onClick={() => handleEdit(index)} className="edit-btn">Edit</button>
                    <button onClick={() => handleDelete(index)} className="delete-btn">Delete</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </>
  );
};

export default EmpForm;
