import Employee from '../models/Employee.js';

const getEmployees = async (req, res) => {
  const employees = await Employee.find();
  res.json(employees);
};

const getEmployeeById = async (req, res) => {
  const employee = await Employee.findById(req.params.id);

  if (employee) {
    res.json(employee);
  } else {
    res.status(404);
    throw new Error('Employee not found');
  }
};

const createEmployee = async (req, res) => {
  const employee = await Employee.create(req.body);

  res.status(201).json(employee);
};

const updateEmployee = async (req, res) => {
  const employee = await Employee.findById(req.params.id);

  if (employee) {
    Object.assign(employee, req.body);

    const updatedEmployee = await employee.save();

    res.json(updatedEmployee);
  } else {
    res.status(404);
    throw new Error('Employee not found');
  }
};

const deleteEmployee = async (req, res) => {
  const employee = await Employee.findById(req.params.id);

  if (employee) {
    await employee.deleteOne();
    res.json({ message: 'Employee removed' });
  } else {
    res.status(404);
    throw new Error('Employee not found');
  }
};

export {
  getEmployees,
  getEmployeeById,
  createEmployee,
  updateEmployee,
  deleteEmployee,
};