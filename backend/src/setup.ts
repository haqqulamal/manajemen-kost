import { setupDatabase } from './config/schema.js';

async function main() {
  try {
    await setupDatabase();
    console.log('\n✅ Database setup completed successfully!');
    process.exit(0);
  } catch (error) {
    console.error('\n❌ Database setup failed:', error);
    process.exit(1);
  }
}

main();
