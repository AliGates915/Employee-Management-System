import mongoose from 'mongoose';

const employeeSchema = new mongoose.Schema(
  {
    employeeName: {
      type: String,
      required: true,
    },
    department: {
      type: String,
      required: true,
    },
    jobTitle: {
      type: String,
      required: true,
    },
    supervisorName: {
      type: String,
    },
    employmentFrom: {
      type: Date,
    },
    employmentTo: {
      type: Date,
    },
    referenceProvidedBy: {
      type: String,
    },
    companyName: {
      type: String,
    },
    emailAddress: {
      type: String,
    },
    phoneNumber: {
      type: String,
    },
    responsibilities: {
      type: String,
    },
    status: {
      type: String,
      enum: ['Active', 'Inactive'],
      default: 'Active',
    },
  },
  {
    timestamps: true,
  }
);

const Employee = mongoose.model('Employee', employeeSchema);

export default Employee;