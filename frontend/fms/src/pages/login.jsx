import { Link } from 'react-router-dom';
import'./Register.css'
function Login() {
  return (
    <div className="login">
      <div className="login-card">

      

        <p>Welcome back! Login to your account.</p><b><br /></b>

        <form>
          <label>Email Address</label>
          <input type="email" placeholder="Enter your email" required/><br /><br />

          <label>Password</label>
          <input type="password" placeholder="Enter your password" required/><br /><br />

          <button type="submit">
            <Link to="/Dashboard"> Login</Link>
          </button>
        </form>

        <p>
          Don't have an account?
          <Link to="/register"> Register</Link>
        </p>

      </div>
    </div>
  );
}

export default Login;