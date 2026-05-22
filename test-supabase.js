const url = 'https://zaoldewqvmqxkollpmzq.supabase.co/auth/v1/health';
const apiKey = 'sb_publishable_16Dq4Wj7aR630L8l9kLnpg_wMTYP4qX';

fetch(url, {
  headers: {
    'apikey': apiKey,
    'Authorization': `Bearer ${apiKey}`
  }
}).then(res => {
  console.log('Status:', res.status);
  return res.text();
}).then(text => {
  console.log('Body:', text);
}).catch(err => {
  console.error('Error:', err.message);
});
