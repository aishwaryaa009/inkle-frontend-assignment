const https = require('https');

https.get('https://685013d7e7c42cfd17974a33.mockapi.io/taxes', (resp) => {
  let data = '';

  resp.on('data', (chunk) => {
    data += chunk;
  });

  resp.on('end', () => {
    const jsonData = JSON.parse(data);
    console.log('Sample dates:');
    jsonData.slice(0, 5).forEach(item => console.log(item.requestDate));
    console.log('\nSample genders:');
    const genders = [...new Set(jsonData.map(item => item.gender))];
    console.log(genders);
  });

}).on("error", (err) => {
  console.log("Error: " + err.message);
});