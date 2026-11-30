"use client";
import { useState } from "react";
import { auth } from "../firebase";
import { createUserWithEmailAndPassword, signInWithEmailAndPassword } from "firebase/auth";
import { useRouter } from "next/navigation";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const router = useRouter();

  const handleSignup = async () => {
    try {
      await createUserWithEmailAndPassword(auth, email, password);
      alert("Signed up! Now log in.");
    } catch (err) { alert(err.message); }
  };

  const handleLogin = async () => {
    try {
      await signInWithEmailAndPassword(auth, email, password);
      router.push("/notes");
    } catch (err) { alert(err.message); }
  };

  return (
    <div style={{ padding: 20 }}>
      <h2>Login / Sign Up</h2>
      <input placeholder="Email" onChange={(e) => setEmail(e.target.value)} /><br/><br/>
      <input placeholder="Password" type="password" onChange={(e) => setPassword(e.target.value)} /><br/><br/>
      <button onClick={handleSignup}>Sign Up</button>
      <button onClick={handleLogin} style={{ marginLeft: 10 }}>Log In</button>
    </div>
  );
}