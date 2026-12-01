const students = [
  { name: "Alice", score: 42 },
  { name: "Bob", score: 55 },
  { name: "Charlie", score: 68 },
  { name: "David", score: 48 },
  { name: "Eve", score: 91 },
];

// เริ่มเขียนโค้ดตรงนี้
// - ให้เขียนโปรแกรมโดยใช้ Built-in Array Function ทำกระบวนการต่อไปนี้
//     1. ให้กรองข้อมูลนักเรียนที่มีคะแนนมากกว่า 50
//     2. ให้เพิ่มคะแนนนักเรียนแต่ละคนที่ผ่านการกรองในข้อหนึ่ง 10%
//     3. ให้หาผลรวมของคะแนนทั้งหมดจากข้อ 2
//     4. ให้นำคะแนนที่รวมแล้ว มาแสดงบนหน้าจอ Console ในรูปแบบ
//     `"Total score is <ค่าของคะแนนที่รวมแล้ว>"` (ห้าม Hard-Code ค่าเข้าไปใน String โดยตรง)
const passedStudents = students.filter((student) => student.score > 50);
//console.log(result);
const boostedScores = passedStudents.map((student) => student.score * 1.1);
//console.log(result2);
const totalScore = boostedScores.reduce((acc, score) => acc + score, 0);
//console.log(result3);
console.log(`Total score is ${totalScore.toFixed(1)}`);
