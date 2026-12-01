// เริ่มเขียนโค้ดตรงนี้
// - สมมุติว่ามี Function `getUsers` ที่ทำหน้าที่ ดึงข้อมูล User (ผู้ใช้งานในระบบ) จาก Server ชื่อ `Jsonplaceholder`
//     - Endpoint ที่ใช้ดึงข้อมูล User คือ `https://jsonplaceholder.typicode.com/users`
// - ให้เขียนโปรแกรมดังนี้
//     - ดึงข้อมูล User จาก Server ชื่อ `Jsonplaceholder` ด้วย Built-in `fetch` Function
//     - สมมุติว่าข้อมูลที่ได้จาก Server เป็นแบบนี้ (คลิกเพื่อแสดงข้อมูล)
//         ```jsx
//         [
//           {
//             id: 1,
//             name: 'Leanne Graham',
//             username: 'Bret',
//             email: 'Sincere@april.biz',
//             address: {
//               street: 'Kulas Light',
//               suite: 'Apt. 556',
//               city: 'Gwenborough',
//               zipcode: '92998-3874',
//               geo: { lat: '-37.3159', lng: '81.1496' }
//             },
//             phone: '1-770-736-8031 x56442',
//             website: 'hildegard.org',
//             company: {
//               name: 'Romaguera-Crona',
//               catchPhrase: 'Multi-layered client-server neural-net',
//               bs: 'harness real-time e-markets'
//             }

//     - ให้แปลงข้อมูลที่ได้จาก Server ให้อยู่ในรูปแบบ Array ของชื่อที่มีความยาวตัวอักษรมากกว่า 17 ตัวอักษร ใช้ Built-in Array Function (Map, Filter หรือ Reduce)
//     ผลลัพธ์ควรจะแสดงบนหน้าจอแบบนี้
//     [ 'Mrs. Dennis Schulist', 'Nicholas Runolfsdottir V', 'Clementina DuBuque' ]
async function getUsers() {
  const response = await fetch("https://jsonplaceholder.typicode.com/users");

  const data = await response.json();
  // console.log(data);
  const names = data.map((user) => user.name);
  //  console.log(names);
  const result = names.filter((name) => name.length > 17);
  return result;
  //   console.log(resultName);
}

getUsers().then((result) => {
  console.log(result);
});
