const fs = require('fs');

fs.readFile('marks.json', 'utf8', (err, data) => {
  if (err) {
    console.error('Error reading file:', err);
    return;
  }

    const students = JSON.parse(data);
    const marks = students.map(s => s.marks);

    const highest = Math.max(...marks);
    const lowest = Math.min(...marks);
    const average = marks.reduce((sum, m) => sum + m, 0) / marks.length;

    const report = `Highest: ${highest}\nLowest: ${lowest}\nAverage: ${average}`;

    fs.writeFile('report.txt', report, (err) => {
      if (err) {
        console.error('Error writing file:', err);
        return;
      }
      console.log('Report generated successfully!');
      console.log(report);
    });

});   
