import { useState,useEffect } from "react";

function UseFetch() {
  const [profile, setProfile] = useState([]);
  const [numberOfProfile, setNumberOfProfile] = useState("");
  const [searchUser, setSearchUser] = useState(""); // for username search
  const [singleUser, setSingleUser] = useState(null);

  // 🔹 Fetch random profiles
  async function generateProfile(count) {
    const ran = Math.floor(1 + Math.random() * 10000);
    const response = await fetch(
      `https://api.github.com/users?since=${ran}&per_page=${count}`
    );
    const data = await response.json();
    setProfile(data);
    setSingleUser(null); // clear single user when loading random profiles
  }

  // 🔹 Fetch a specific user by username
  async function fetchUserByName(username) {
    if (!username) return;
    try {
      const response = await fetch(`https://api.github.com/users/${username}`);
      if (!response.ok) {
        alert("User not found");
        return;
      }
      const data = await response.json();
      setSingleUser(data);
      setProfile([]); // clear random profiles when searching single user
    } catch (error) {
      console.error(error);
    }
  }

  useEffect(() => {
    generateProfile(10);
  }, []);

  return {generateProfile,fetchUserByName,numberOfProfile,setNumberOfProfile,profile,searchUser,setSearchUser,setSearchUser,singleUser}
}

export default UseFetch;
