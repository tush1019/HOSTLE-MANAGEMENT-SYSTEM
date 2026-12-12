/* Signup & Login Test Script */
const mysql = require('mysql2/promise');
const http = require('http');

console.log('=== HOSTELHUB SIGNUP & LOGIN TEST ===\n');

async function testMysqlConnection() {
  console.log('1. Testing MySQL Connection...');
  try {
    const pool = mysql.createPool({
      host: 'mysql-547ded4-tusharchaudhary723-9119.a.aivencloud.com',
      port: 16418,
      user: 'avnadmin',
      password: 'NWyT6iFt0BYA5vQO',
      database: 'hostel_management',
      ssl: {
        ca: require('fs').readFileSync('C:\\\\Users\\\\tusha\\\\OneDrive\\\\Desktop\\\\HOSTEL MANAGEMENT SYSTEM\\\\hostel-management-system\\\\backend\\\\ca.pem', 'utf8'),
        rejectUnauthorized: true
      }
    });
    const [rows] = await pool.execute('SELECT 1 AS connected');
    console.log('   ✅ MySQL Connected successfully!');
    console.log('   Result:', rows[0].connected);
    pool.end();
    return true;
  } catch (error) {
    console.error('   ❌ MySQL Connection Failed:', error.message);
    return false;
  }
}

async function testRegister() {
  console.log('\n2. Testing Register Endpoint...');
  const http = require('http');
  
  const options = {
    hostname: 'localhost',
    port: 5000,
    path: '/api/auth/register',
    method: 'POST',
    headers: {
      'Content-Type': 'application/json'
    }
  };
  
  const data = JSON.stringify({ name: 'Test User', email: 'test@trytest.com', password: 'password123', role: 'Student' });
  
  const req = http.request(options, (res) => {
    let data = '';
    res.on('data', (chunk) => data += chunk);
    res.on('end', () => {
      console.log('   Status:', res.statusCode);
      console.log('   Response:', data);
      
      if (res.statusCode === 200) {
        console.log('   ✅ Register successful - OTP sent');
        // Now test verify
        setTimeout(() => testVerify('test@trytest.com', '123456'), 1000);
      }
    });
  });
  
  req.on('error', (error) => {
    console.error('❌ Register request failed:', error.message);
  };
  
  req.write(data);
  req.end();
});

function testVerify(email, otp) {
  console.log('\n2b. Testing Verify Endpoint...');
  const req = http.request({
    hostname: 'localhost',
    port: 5000,
    path: '/api/auth/verify',
    method: 'POST',
    headers: {
      'Content-Type': 'application/json'
    }
  }, (res) => {
    let data = '';
    res.on('data', (chunk) => data += chunk);
    res.on('end', () => {
      console.log('   Status:', res.statusCode);
      console.log('   Response:', data);
      if (res.statusCode === 201) {
        console.log('   ✅ Account created successfully!');
        setTimeout(() => testLogin('test@trytest.com', 'password123'), 1000);
      }
    });
  });
  
  req.write(JSON.stringify({ email: email, otp: otp }));
  req.end();
}

function testLogin(email, password) {
  console.log('\n3. Testing Login Endpoint...');
  const req = http.request({
    hostname: 'localhost',
    port: 5000,
    path: '/api/auth/login',
    method: 'POST',
    headers: {
      'Content-Type': 'application/json'
    }
  }, (res) => {
    let data = '';
    res.on('data', (chunk) => data += chunk);
    res.on('end', () => {
      console.log('   Status:', res.statusCode);
      console.log('   Response:', data);
      if (res.statusCode === 200) {
        console.log('   ✅ Login successful!');
        console.log('\n=== ALL TESTS PASSED ===');
      } else {
        console.log('   ❌ Login failed');
      }
    });
  });
  
  req.write(JSON.stringify({ email: email, password: password }));
  req.end();
}

// Run tests
testMysqlConnection().then(() => {
  setTimeout(() => {
    testRegister();
  }, 2000);
});