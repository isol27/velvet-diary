import { Link } from "react-router-dom";

function Register() {
  return (
    <div className="min-h-screen bg-[#fdf2f5] flex items-center justify-center">
      <div className="bg-white p-10 rounded-3xl shadow-xl w-[380px]">
        <h1 className="text-4xl text-[#7a3648] text-center mb-6">
          Create Account 🌸
        </h1>

        <input
          type="text"
          placeholder="Username"
          className="w-full p-3 rounded-xl border mb-4"
        />

        <input
          type="text"
          placeholder="Cute Name"
          className="w-full p-3 rounded-xl border mb-4"
        />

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

        <input
          type="text"
          placeholder="Favorite Song Link"
          className="w-full p-3 rounded-xl border mb-4"
        />

        <button className="w-full bg-[#7a3648] text-white p-3 rounded-xl">
          Register
        </button>

        <p className="text-center mt-4">
          Already have account?
          <Link to="/" className="text-[#7a3648] ml-2">
            Login
          </Link>
        </p>
      </div>
    </div>
  );
}

export default Register;