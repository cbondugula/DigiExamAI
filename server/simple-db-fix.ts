import { db } from './db';
import { users } from '@shared/schema';
import bcrypt from 'bcrypt';

export async function createTestUser() {
  try {
    // Hash password
    const passwordHash = await bcrypt.hash('admin123', 10);
    
    // Create test user with only required fields that exist in schema
    const [user] = await db
      .insert(users)
      .values({
        username: 'admin',
        email: 'admin@university.edu',
        passwordHash,
        fullName: 'System Administrator',
        role: 'admin',
        department: 'IT',
        isActive: true,
        verificationStatus: 'verified'
      })
      .returning();
    
    console.log('Test user created:', user);
    return user;
  } catch (error) {
    console.error('Error creating test user:', error);
    throw error;
  }
}

// Run if this file is executed directly
if (require.main === module) {
  createTestUser().then(() => {
    console.log('Test user setup complete');
    process.exit(0);
  }).catch((error) => {
    console.error('Failed to create test user:', error);
    process.exit(1);
  });
}