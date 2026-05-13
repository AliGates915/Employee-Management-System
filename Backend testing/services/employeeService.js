import Employee from '../models/Employee.js';

const getEmployeeStats = async () => {
  const totalEmployees = await Employee.countDocuments();

  const activeEmployees = await Employee.countDocuments({
    status: 'Active',
  });

  return {
    totalEmployees,
    activeEmployees,
  };
};

export { getEmployeeStats };