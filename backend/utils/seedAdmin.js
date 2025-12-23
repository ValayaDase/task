import User from '../models/User.js';

export const seedAdminUser = async () => {
  try {
    const adminExists = await User.findOne({ email: 'admin@lecture.com' });

    if (adminExists) {
      console.log('✓ Admin user already exists');
      return;
    }

    await User.create({
      name: 'Admin User',
      email: 'admin@lecture.com',
      password: 'admin123',
      role: 'admin',
      phone: '+91 9876543210'
    });

    console.log('✓ Default admin user created');
    console.log('  Email: admin@lecture.com');
    console.log('  Password: admin123');
  } catch (error) {
    console.error('Error seeding admin:', error.message);
  }
};

export const seedInstructors = async () => {
  try {
    const count = await User.countDocuments({ role: 'instructor' });
    if (count > 0) {
      console.log('✓ Instructors already exist');
      return;
    }

    const instructors = [
      {
        name: 'Rahul Sharma',
        email: 'rahul@lecture.com',
        password: 'instructor123',
        role: 'instructor',
        phone: '+91 9876543211',
        expertise: ['React', 'JavaScript', 'Node.js']
      },
      {
        name: 'Priya Patel',
        email: 'priya@lecture.com',
        password: 'instructor123',
        role: 'instructor',
        phone: '+91 9876543212',
        expertise: ['Python', 'Django', 'Machine Learning']
      },
      {
        name: 'Amit Kumar',
        email: 'amit@lecture.com',
        password: 'instructor123',
        role: 'instructor',
        phone: '+91 9876543213',
        expertise: ['Java', 'Spring Boot', 'Microservices']
      },
      {
        name: 'Sneha Desai',
        email: 'sneha@lecture.com',
        password: 'instructor123',
        role: 'instructor',
        phone: '+91 9876543214',
        expertise: ['Flutter', 'Dart', 'Mobile Development']
      },
      {
        name: 'Vikram Singh',
        email: 'vikram@lecture.com',
        password: 'instructor123',
        role: 'instructor',
        phone: '+91 9876543215',
        expertise: ['DevOps', 'Docker', 'Kubernetes', 'AWS']
      }
    ];

    await User.insertMany(instructors);
    console.log(`✓ Sample instructors created (${instructors.length})`);
  } catch (error) {
    console.error('Error seeding instructors:', error.message);
  }
};
