import "./Login.css";
import axios from "axios";
import { useState } from "react";

function Login() {
  const [userId, setUserId] = useState("");
  const [password, setPassword] = useState("");
  
  const login = () => {
    console.log(userId, password);
    axios.post("http://localhost:8080/api/loginCheck", {
      userId: userId,
      password: password
    })
    .then((res) => {
      console.log(res.data);
    })
    .catch((err) => {
      alert(err);
    });      
  };

  return (
    <div className="login-container">
      <div className="login-box">
        <h2>로그인</h2>
        <input 
          type="text"
          placeholder="아이디"
          value={userId}
          onChange={(e) => setUserId(e.target.value)}
        />
        <input
          type="password"
          placeholder="비밀번호"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
        <button onClick={login}>
          로그인
        </button>
      </div>
    </div>
  );
}

export default Login;