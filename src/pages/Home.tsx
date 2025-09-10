function Home() {
  const CURRENT_USER = "currentUser";
  const user = JSON.parse(localStorage.getItem(CURRENT_USER) || "null");

  if (!user) {
    return <h2>Bạn chưa đăng nhập!</h2>;
  }

  return (
    <div>
      <h2>Home page</h2>
      <p>Xin chào, {user.email}</p>
    </div>
  );
}

export default Home;
