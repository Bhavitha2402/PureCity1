// import React, { useState } from "react";
// import { useNavigate } from "react-router-dom";

// const Login = () => {
//   const navigate = useNavigate();
//   const [name, setName] = useState("");
//   const [email, setEmail] = useState("");
//   const [password, setPassword] = useState("");
//   const [remember, setRemember] = useState(false);

//   const handleLogin = () => {
//     if (!name || !email || !password) {
//       alert("⚠️ Please fill in all fields.");
//       return;
//     }

//     const userData = { name, email, password };

//     // Save to storage
//     if (remember) {
//       localStorage.setItem("user", JSON.stringify(userData));
//     } else {
//       sessionStorage.setItem("user", JSON.stringify(userData));
//     }

//     alert("✅ Login Successful!");
//     navigate("/index"); // Redirect to index page
//   };

//   return (
//     <div className="container mx-auto flex justify-center items-center min-h-screen">
//       <div className="text-center w-full max-w-md p-6">
//         <h1 className="text-2xl font-bold mb-4">PureCity Login</h1>

//         <div className="card bg-white rounded-lg shadow p-6 space-y-4">
//           <input
//             type="text"
//             placeholder="Full Name"
//             value={name}
//             onChange={(e) => setName(e.target.value)}
//             className="w-full p-2 border rounded-lg"
//           />
//           <input
//             type="email"
//             placeholder="Email"
//             value={email}
//             onChange={(e) => setEmail(e.target.value)}
//             className="w-full p-2 border rounded-lg"
//           />
//           <input
//             type="password"
//             placeholder="Password"
//             value={password}
//             onChange={(e) => setPassword(e.target.value)}
//             className="w-full p-2 border rounded-lg"
//           />

//           <label className="flex items-center gap-2 text-sm">
//             <input
//               type="checkbox"
//               checked={remember}
//               onChange={() => setRemember(!remember)}
//             />
//             Remember Me
//           </label>

//           <button
//             onClick={handleLogin}
//             className="w-full bg-green-500 hover:bg-green-600 text-white p-2 rounded-lg"
//           >
//             Login
//           </button>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default Login;
