import React, { useState } from 'react';

const StudentModal = ({ onClose, onAdd, existingNames }) => {
  const [name, setName] = useState('');
  const [age, setAge] = useState('');
  const [grade, setGrade] = useState('');

  const [errors, setErrors] = useState({});

  const validate = () => {
    let errs = {};
    if (!name.trim()) {
      errs.name = 'Name không được bỏ trống';
    } else if (existingNames.includes(name.trim().toLowerCase())) {
      errs.name = 'Tên sinh viên đã tồn tại';
    }

    if (!age || isNaN(age) || Number(age) <= 0) {
      errs.age = 'Tuổi phải lớn hơn 0';
    }

    if (!grade.trim()) {
      errs.grade = 'Grade không được bỏ trống';
    }

    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validate()) {
      onAdd({ name: name.trim(), age: Number(age), grade: grade.trim() });
      setName('');
      setAge('');
      setGrade('');
      setErrors({});
      onClose();
    }
  };

  return (
    <div className="modal">
      <div className="modal-content">
        <h2>Add Student</h2>
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Name:</label>
            <input value={name} onChange={(e) => setName(e.target.value)} />
            {errors.name && <small className="error">{errors.name}</small>}
          </div>

          <div className="form-group">
            <label>Age:</label>
            <input
              type="number"
              value={age}
              onChange={(e) => setAge(e.target.value)}
            />
            {errors.age && <small className="error">{errors.age}</small>}
          </div>

          <div className="form-group">
            <label>Grade:</label>
            <input value={grade} onChange={(e) => setGrade(e.target.value)} />
            {errors.grade && <small className="error">{errors.grade}</small>}
          </div>

          <div className="form-actions">
            <button type="button" onClick={onClose}>Cancel</button>
            <button type="submit">Add</button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default StudentModal;