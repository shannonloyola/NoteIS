import React, { useEffect, useState } from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { onAuthStateChanged, signOut } from "firebase/auth";
import { auth } from "./firebase";

import LoginPage from "./pages/LoginPage";
import NotesPage from "./pages/NotesPage";

export default function App() {
  const [user, setUser] = useState(undefined); // undefined = checking, null = logged out

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (u) => {
      setUser(u || null);
    });
    return unsubscribe;
  }, []);

  // Keeps the screen from flashing during Firebase check
  if (user === undefined) {
    return (
      <div style={{textAlign:"center", paddingTop:"30vh", fontSize:20}}>
        Loading...
      </div>
    );
  }

  return (
    <BrowserRouter>
      <Routes>

        {/* Login */}
        <Route
          path="/login"
          element={user ? <Navigate to="/notes" /> : <LoginPage />}
        />

        {/* Protected Notes Page */}
        <Route
          path="/notes"
          element={user ? <NotesPage /> : <Navigate to="/login" />}
        />

        {/* Default path redirect */}
        <Route path="*" element={<Navigate to={user ? "/notes" : "/login"} />} />
      </Routes>

      {/* Temporary logout button (we’ll style later) */}
      {user && (
        <button
          style={{
            position: "fixed",
            bottom: 20,
            right: 20,
            padding: "8px 12px",
            borderRadius: 8,
            border: "none",
            background: "#444",
            color: "white",
            cursor: "pointer"
          }}
          onClick={() => signOut(auth)}
        >
          Logout
        </button>
      )}
    </BrowserRouter>
  );
}
