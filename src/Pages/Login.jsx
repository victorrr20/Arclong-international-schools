export default function Login() {
  return (
    <div className="container">
      <div className="login-card">
        <div className="logo">
          <div className="logo-icon">🎓</div>
          <h2>ARCLONG</h2>
        </div>

        <div className="form-group">
          <label>Username</label>
          <div className="input-box">
            <input type="text" placeholder="Enter username" />
            <span className="icon">✉️</span>
          </div>
        </div>

        <div className="form-group">
          <label>Password</label>
          <div className="input-box">
            <input type="password" placeholder="Enter password" />
            <span className="icon">🔒</span>
          </div>
        </div>

        <div className="options">
          <label className="remember">
            <input type="checkbox" /> Remember Me
          </label>
          <span className="forgot">Forgot Password?</span>
        </div>

        <button className="login-btn">Login</button>

        <p className="divider">or sign in with</p>

        <div className="socials">
          <button className="fb">f</button>
          <button className="tw">t</button>
          <button className="gp">G+</button>
          <button className="gh">⚙</button>
        </div>
      </div>

      <p className="signup">
        Don’t have an account? <span>Signup now!</span>
      </p>
    </div>
  );
}