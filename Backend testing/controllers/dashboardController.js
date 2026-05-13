// controllers/dashboardController.js
import Employee from '../models/Employee.js';

// Get dashboard statistics
export const getDashboardStats = async (req, res) => {
  try {
    const totalEmployees = await Employee.countDocuments();
    const activeEmployees = await Employee.countDocuments({ status: 'Active' });
    const inactiveEmployees = await Employee.countDocuments({ status: 'Inactive' });
    
    // Get unique departments
    const departments = await Employee.distinct('department');
    const totalDepartments = departments.length;
    
    // Calculate attendance rate (example - you can implement actual attendance logic)
    const attendanceRate = '94%';
    
    // Calculate percentage changes (you can implement based on previous month data)
    const stats = {
      totalEmployees: {
        value: totalEmployees,
        change: '+12%',
        trend: 'up'
      },
      activeEmployees: {
        value: activeEmployees,
        change: '+5%',
        trend: 'up'
      },
      inactiveEmployees: {
        value: inactiveEmployees,
        change: '-3%',
        trend: 'down'
      },
      departments: {
        value: totalDepartments,
        change: '0%',
        trend: 'neutral'
      },
      attendance: {
        value: attendanceRate,
        change: '-2%',
        trend: 'down'
      }
    };
    
    res.json(stats);
  } catch (error) {
    console.error('Error fetching dashboard stats:', error);
    res.status(500).json({ message: 'Server error' });
  }
};

// Get employee growth data for chart
export const getEmployeeGrowth = async (req, res) => {
  try {
    // Get employees grouped by month (last 6 months)
    const sixMonthsAgo = new Date();
    sixMonthsAgo.setMonth(sixMonthsAgo.getMonth() - 6);
    
    const employees = await Employee.aggregate([
      {
        $match: {
          createdAt: { $gte: sixMonthsAgo }
        }
      },
      {
        $group: {
          _id: {
            year: { $year: '$createdAt' },
            month: { $month: '$createdAt' }
          },
          count: { $sum: 1 }
        }
      },
      {
        $sort: { '_id.year': 1, '_id.month': 1 }
      }
    ]);
    
    // Format data for chart
    const monthNames = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
    const growthData = employees.map(item => ({
      month: monthNames[item._id.month - 1],
      employees: item.count,
      year: item._id.year
    }));
    
    // If no data, return sample data
    if (growthData.length === 0) {
      const sampleData = [
        { month: 'Jan', employees: 10 },
        { month: 'Feb', employees: 18 },
        { month: 'Mar', employees: 30 },
        { month: 'Apr', employees: 40 },
        { month: 'May', employees: 55 },
        { month: 'Jun', employees: 68 }
      ];
      return res.json(sampleData);
    }
    
    res.json(growthData);
  } catch (error) {
    console.error('Error fetching employee growth:', error);
    res.status(500).json({ message: 'Server error' });
  }
};

// Get department distribution
export const getDepartmentDistribution = async (req, res) => {
  try {
    const distribution = await Employee.aggregate([
      {
        $group: {
          _id: '$department',
          count: { $sum: 1 }
        }
      },
      {
        $project: {
          name: '$_id',
          count: 1,
          _id: 0
        }
      }
    ]);
    
    const total = distribution.reduce((sum, dept) => sum + dept.count, 0);
    
    // Add percentage
    const distributionWithPercentage = distribution.map(dept => ({
      ...dept,
      percentage: ((dept.count / total) * 100).toFixed(1)
    }));
    
    res.json(distributionWithPercentage);
  } catch (error) {
    console.error('Error fetching department distribution:', error);
    res.status(500).json({ message: 'Server error' });
  }
};

// Get recent activities
export const getRecentActivities = async (req, res) => {
  try {
    // Get recent employees (last 5)
    const recentEmployees = await Employee.find()
      .sort({ createdAt: -1 })
      .limit(5)
      .select('employeeName department createdAt');
    
    const activities = recentEmployees.map(emp => ({
      id: emp._id,
      type: 'new_employee',
      title: 'New employee joined',
      name: emp.employeeName,
      department: emp.department,
      time: emp.createdAt,
      timeAgo: getTimeAgo(emp.createdAt)
    }));
    
    res.json(activities);
  } catch (error) {
    console.error('Error fetching recent activities:', error);
    res.status(500).json({ message: 'Server error' });
  }
};

// Get position distribution
export const getPositionDistribution = async (req, res) => {
  try {
    const distribution = await Employee.aggregate([
      {
        $group: {
          _id: '$jobTitle',
          count: { $sum: 1 }
        }
      },
      {
        $project: {
          title: '$_id',
          count: 1,
          _id: 0
        }
      },
      {
        $sort: { count: -1 }
      },
      {
        $limit: 10
      }
    ]);
    
    const total = distribution.reduce((sum, pos) => sum + pos.count, 0);
    
    // Add percentage
    const distributionWithPercentage = distribution.map(pos => ({
      ...pos,
      percentage: ((pos.count / total) * 100).toFixed(1)
    }));
    
    res.json(distributionWithPercentage);
  } catch (error) {
    console.error('Error fetching position distribution:', error);
    res.status(500).json({ message: 'Server error' });
  }
};

// Helper function to get time ago
function getTimeAgo(date) {
  const seconds = Math.floor((new Date() - new Date(date)) / 1000);
  
  let interval = seconds / 31536000;
  if (interval > 1) return Math.floor(interval) + ' years ago';
  
  interval = seconds / 2592000;
  if (interval > 1) return Math.floor(interval) + ' months ago';
  
  interval = seconds / 86400;
  if (interval > 1) return Math.floor(interval) + ' days ago';
  
  interval = seconds / 3600;
  if (interval > 1) return Math.floor(interval) + ' hours ago';
  
  interval = seconds / 60;
  if (interval > 1) return Math.floor(interval) + ' minutes ago';
  
  return Math.floor(seconds) + ' seconds ago';
}