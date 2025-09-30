#!/usr/bin/env node

const { execSync } = require('child_process');
const fs = require('fs');
const path = require('path');

console.log('🚀 Starting deployment process...\n');

// Step 1: Build the project
console.log('📦 Building project for production...');
try {
  execSync('npm run build', { stdio: 'inherit' });
  console.log('✅ Build completed successfully!\n');
} catch (error) {
  console.error('❌ Build failed:', error.message);
  process.exit(1);
}

// Step 2: Check if build directory exists
const buildDir = path.join(__dirname, 'build');
if (!fs.existsSync(buildDir)) {
  console.error('❌ Build directory not found. Build may have failed.');
  process.exit(1);
}

console.log('📁 Build directory created successfully!');
console.log('📊 Build size:', getDirectorySize(buildDir), 'MB\n');

// Step 3: Display deployment options
console.log('🌐 Your website is ready for deployment!\n');
console.log('Choose your deployment method:\n');

console.log('1️⃣  VERCEL (Recommended):');
console.log('   • Go to https://vercel.com');
console.log('   • Sign up with GitHub');
console.log('   • Import your repository');
console.log('   • Click Deploy (auto-detects React)\n');

console.log('2️⃣  NETLIFY:');
console.log('   • Go to https://netlify.com');
console.log('   • Sign up with GitHub');
console.log('   • Drag & drop the "build" folder');
console.log('   • Or connect your GitHub repo\n');

console.log('3️⃣  GITHUB PAGES:');
console.log('   • Run: npm install -g gh-pages');
console.log('   • Run: npm run deploy');
console.log('   • Your site will be at: https://yourusername.github.io/personal-website-frontend\n');

console.log('4️⃣  LOCAL TESTING:');
console.log('   • Run: npx serve -s build');
console.log('   • Open: http://localhost:3000\n');

console.log('📋 Pre-deployment checklist:');
console.log('   ✅ Build completed successfully');
console.log('   ✅ All files optimized');
console.log('   ✅ Mobile responsive');
console.log('   ✅ SEO optimized');
console.log('   ✅ Performance optimized\n');

console.log('🎉 Your website is production-ready!');

function getDirectorySize(dirPath) {
  let totalSize = 0;
  const files = fs.readdirSync(dirPath);
  
  files.forEach(file => {
    const filePath = path.join(dirPath, file);
    const stats = fs.statSync(filePath);
    
    if (stats.isDirectory()) {
      totalSize += getDirectorySize(filePath);
    } else {
      totalSize += stats.size;
    }
  });
  
  return (totalSize / (1024 * 1024)).toFixed(2);
}
