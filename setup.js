#!/usr/bin/env node

const { execSync } = require('child_process');
const fs = require('fs');
const path = require('path');

console.log('🚀 Setting up Sports Talent Assessment App...\n');

// Check if node_modules exists
if (!fs.existsSync('node_modules')) {
  console.log('📦 Installing dependencies...');
  try {
    execSync('npm install', { stdio: 'inherit' });
    console.log('✅ Dependencies installed successfully!\n');
  } catch (error) {
    console.error('❌ Failed to install dependencies:', error.message);
    process.exit(1);
  }
} else {
  console.log('✅ Dependencies already installed\n');
}

// Check if Android SDK is available
console.log('🔍 Checking Android setup...');
try {
  execSync('adb version', { stdio: 'pipe' });
  console.log('✅ Android SDK found\n');
} catch (error) {
  console.log('⚠️  Android SDK not found. Please install Android Studio and set up Android SDK\n');
}

// Create necessary directories
const dirs = [
  'android/app/src/main/java/com/sportstalentassessment',
  'android/app/src/main/res/values',
  'android/app/src/main/res/mipmap-hdpi',
  'android/app/src/main/res/mipmap-mdpi',
  'android/app/src/main/res/mipmap-xhdpi',
  'android/app/src/main/res/mipmap-xxhdpi',
  'android/app/src/main/res/mipmap-xxxhdpi',
];

dirs.forEach(dir => {
  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
    console.log(`📁 Created directory: ${dir}`);
  }
});

console.log('\n🎉 Setup complete!');
console.log('\n📱 To run the app:');
console.log('   For Android: npm run android');
console.log('   For iOS: npm run ios');
console.log('   To start Metro: npm start');
console.log('\n📚 Make sure you have:');
console.log('   - Android Studio installed (for Android)');
console.log('   - Xcode installed (for iOS)');
console.log('   - Physical device or emulator running');
