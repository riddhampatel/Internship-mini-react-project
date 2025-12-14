import React from 'react';
import './SignIn.css';

const SignIn = () => {
  return (
    <div className="signin">
      <form className="signin-form">
        <h1>Sign In</h1>
        <input type="email" placeholder="Email" required />
        <input type="password" placeholder="Password" required />
        <button type="submit">Login</button>
      </form>
    </div>
  );
};

export default SignIn;
