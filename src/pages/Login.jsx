import { Link } from "react-router-dom";

function Login() {
  return (
    <div className="min-h-screen bg-pink-100 flex items-center justify-center">
      <div className="bg-white p-10 rounded-3xl shadow-xl w-[350px]">
        <h1 className="text-4xl text-pink-700 text-center mb-6">
          Velvet Diary 💕
        </h1>

        <input
          type="email"
          placeholder="Email"
          className="w-full p-3 rounded-xl border mb-4"
        />

        <input
          type="password"
          placeholder="Password"
          className="w-full p-3 rounded-xl border mb-4"
        />

        <button className="w-full bg-pink-600 text-white p-3 rounded-xl">
          Login
        </button>

        <p className="text-center mt-4">
          No account?
          <Link to="/register" className="text-pink-700 ml-2">
            Register
          </Link>
        </p>
      </div>
    </div>
  );
}

export default Login;