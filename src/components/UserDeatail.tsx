import { useParams } from "react-router-dom";

const data = [
  {
    id: 1,
    userName: "Nguyen Van A",
    email: "nva@gmail.com",
    address: "Ha Noi",
  },
  {
    id: 2,
    userName: "Nguyen Van B",
    email: "nvb@gmail.com",
    address: "Ho Chi Minh",
  },
  {
    id: 3,
    userName: "Nguyen Van C",
    email: "nvc@gmail.com",
    address: "Da Nang",
  },
];

export default function UserDetail() {
  const { id } = useParams<{ id: string }>();
  const user = data.find((el) => el.id === parseInt(id!));

  if (!user) {
    return <h2>User không tồn tại</h2>;
  }

  return (
    <div className="item-user">
      <h2>Chi tiết User</h2>
      <p>ID: {user.id}</p>
      <p>User Name: {user.userName}</p>
      <p>Email: {user.email}</p>
      <p>Address: {user.address}</p>
    </div>
  );
}
