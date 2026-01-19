import { useState } from "react";
import ResumeUpload from "./components/ResumeUpload";
import MyResumes from "./components/MyResumes";
import Signup from "./components/Signup";
import Login from "./components/Login";
import Profile from "./components/Profile";

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(
    !!localStorage.getItem("token")
  );

  return (
    <div>
      <h1>ResumeRank</h1>

      {!isLoggedIn && (
        <>
          <Signup />
          <hr />
          <Login setIsLoggedIn={setIsLoggedIn} />
        </>
      )}

      {isLoggedIn && (
        <>
          <Profile setIsLoggedIn={setIsLoggedIn} />
          <hr />
          <ResumeUpload />
          <hr />
          <MyResumes />
        </>
      )}
    </div>
  );
}

export default App;
