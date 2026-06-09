const fs = require('fs');

fs.readFile('users.json', 'utf8', (err, data) => {
  if (err) {
    console.error('Error reading file:', err);
    return;
  }

  const users = JSON.parse(data);
  const emails = users.map(user => user.email);

  fs.writeFile('emails.txt', emails.join('\n'), (err) => {
    if (err) {
      console.error('Error writing file:', err);
      return;
    }
    console.log('Emails extracted successfully!');
  });
});   
