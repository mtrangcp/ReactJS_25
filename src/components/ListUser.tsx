import { useNavigate } from "react-router-dom";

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

export default function ListUser() {
  const navigate = useNavigate();

  return (
    <div className="list-user">
      {data.map((el) => {
        return (
          <div className="item-user" key={el.id}>
            <p>ID: {el.id}</p>
            <p>User Name: {el.userName}</p>
            <p>Email: {el.email}</p>
            <p>Address: {el.address}</p>
            <button onClick={() => navigate(`/detailUser/${el.id}`)}>
              Xem chi tiet
            </button>
          </div>
        );
      })}
    </div>
  );
}
