import { Link } from "react-router-dom";

export default function CustomLink() {
  return (
    <div>
      <h1>Trang chủ</h1>
      <Link to="/home-page">Đi đến HomePage</Link>
    </div>
  );
}
