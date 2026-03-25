// ------------  Thực hiện tính toán ------------
let today = new Date().toLocaleDateString();
let time = new Date().toLocaleTimeString();
const welcome = [
  "Hello Guys",
  "Nỉ hảo nỉ hảo",
  "sa qua ni khạp khạp",
  "Bonjour bonjour",
  "Xin chào mày",
];
function randomNumber() {
  return Math.floor(Math.random() * welcome.length);
}
// ------------ Chỉ cần lấy kết quả của hàm ở dưới để export ------------
function Bai13() {
  const title = welcome[randomNumber()];
  return (
    <>
      <h1>Bài 13.1</h1>;<h1>{title}</h1>
      <p>
        Hôm nay là: <strong>{today}</strong>. Thời gian hiện tại:
        <strong>{time}</strong>
      </p>
    </>
  );
}
// ------------ Export đúng phần kết quả thôi, qua bên App.jsx import ------------
export default Bai13;
