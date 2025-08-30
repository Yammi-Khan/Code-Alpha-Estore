const http = require('http');

console.log('🔍 Verifying CodeAlpha E-Store Setup...\n');

// Test backend health
function testBackend() {
  return new Promise((resolve) => {
    const req = http.request({
      hostname: 'localhost',
      port: 5000,
      path: '/api/health',
      method: 'GET',
      timeout: 5000
    }, (res) => {
      let data = '';
      res.on('data', (chunk) => {
        data += chunk;
      });
      res.on('end', () => {
        try {
          const response = JSON.parse(data);
          if (response.status === 'success') {
            console.log('✅ Backend is running on http://localhost:5000');
            resolve(true);
          } else {
            console.log('❌ Backend health check failed');
            resolve(false);
          }
        } catch (error) {
          console.log('❌ Backend response parsing failed');
          resolve(false);
        }
      });
    });

    req.on('error', (error) => {
      console.log('❌ Backend is not running (http://localhost:5000)');
      console.log('   Make sure to start the backend first: npm run server');
      resolve(false);
    });

    req.on('timeout', () => {
      console.log('❌ Backend connection timeout');
      resolve(false);
    });

    req.end();
  });
}

// Test frontend
function testFrontend() {
  return new Promise((resolve) => {
    const req = http.request({
      hostname: 'localhost',
      port: 3000,
      path: '/',
      method: 'GET',
      timeout: 5000
    }, (res) => {
      if (res.statusCode === 200) {
        console.log('✅ Frontend is running on http://localhost:3000');
        resolve(true);
      } else {
        console.log('❌ Frontend returned status:', res.statusCode);
        resolve(false);
      }
    });

    req.on('error', (error) => {
      console.log('❌ Frontend is not running (http://localhost:3000)');
      console.log('   Make sure to start the frontend first: npm run client');
      resolve(false);
    });

    req.on('timeout', () => {
      console.log('❌ Frontend connection timeout');
      resolve(false);
    });

    req.end();
  });
}

async function runTests() {
  console.log('🧪 Testing application components...\n');
  
  const backendOk = await testBackend();
  const frontendOk = await testFrontend();
  
  console.log('\n📊 Test Results:');
  console.log(`Backend: ${backendOk ? '✅ Running' : '❌ Not Running'}`);
  console.log(`Frontend: ${frontendOk ? '✅ Running' : '❌ Not Running'}`);
  
  if (backendOk && frontendOk) {
    console.log('\n🎉 All tests passed! Your application is running successfully.');
    console.log('\n🌐 Access your application:');
    console.log('   Frontend: http://localhost:3000');
    console.log('   Backend API: http://localhost:5000');
    console.log('   Health Check: http://localhost:5000/api/health');
  } else {
    console.log('\n⚠️  Some components are not running.');
    console.log('\n🚀 To start the application:');
    console.log('   npm start');
    console.log('\n   Or start individually:');
    console.log('   Backend: npm run server');
    console.log('   Frontend: npm run client');
  }
}

runTests();
