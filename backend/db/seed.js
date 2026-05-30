const sqlite3 = require('sqlite3').verbose();
const path = require('path');

const db = new sqlite3.Database(path.resolve(__dirname, 'database.db'));

db.serialize(() => {
  db.run(`CREATE TABLE IF NOT EXISTS sales (
    month TEXT, revenue INTEGER, units_sold INTEGER
  )`);

  db.run(`CREATE TABLE IF NOT EXISTS employees (
    name TEXT, department TEXT, salary INTEGER
  )`);

  const sales = [
    ['January',32000,120], ['February',28000,98],
    ['March',41000,150],   ['April',45000,165],
    ['May',38000,140],     ['June',52000,190]
  ];

  const employees = [
    ['Ravi','Engineering',75000], ['Priya','Marketing',62000],
    ['Arjun','Engineering',80000],['Sneha','HR',55000],
    ['Kiran','Marketing',67000],  ['Anil','Engineering',72000]
  ];

  sales.forEach(([month, revenue, units]) => {
    db.run(`INSERT INTO sales VALUES (?,?,?)`, [month, revenue, units]);
  });

  employees.forEach(([name, dept, salary]) => {
    db.run(`INSERT INTO employees VALUES (?,?,?)`, [name, dept, salary]);
  });

  console.log('✅ Database seeded successfully!');
});