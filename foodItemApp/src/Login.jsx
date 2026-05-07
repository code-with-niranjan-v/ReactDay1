import { use, useState } from "react";

export const Login = () => {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [status, setStatus] = useState(false);
  const handleLogin = () => {
    if (username == "admin" && password == "1234") {
      setStatus(true);
    } else {
      setStatus(false);
    }
  };
  return (
    <div>
      <input
        onChange={(e) => setUsername(e.target.value)}
        value={username}
        placeholder="Enter User Name"
        type="text"
      />
      <input
        onChange={(e) => setPassword(e.target.value)}
        value={password}
        placeholder="Enter Password"
        type="password"
      />
      <button onClick={handleLogin}>Login</button>
      {status && <p>Login Successfull</p>}
      {!status && <p>Login Failed</p>}
    </div>
  );
};
