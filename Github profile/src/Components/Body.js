// import { useEffect, useState } from "react";

// function Body() {
//   const [profile, setprofile] = useState([]);
//   const [numberofProfile, setnumberofProfile] = useState("");

//   async function generateprofile(count) {
//     const ran=Math.floor(1+Math.random()*10000);
//     const response = await fetch(
//       `https://api.github.com/users?since=${ran}&per_page=${count}`
//     );
//     const data = await response.json();

//     setprofile(data);
//   }
//   useEffect(() => {
//     generateprofile(10);
//   }, []);

//   return (
//     <div className="but">
//       <input
//         type="number"
//         className="input"
//         placeholder="Search Here"
//         value={numberofProfile}
//         onChange={(e) => setnumberofProfile(e.target.value)}
//       ></input>
//       <button onClick={() => generateprofile(Number(numberofProfile))}>
//         Search Profile Here
//       </button>
//       <div className="profile">
//         {profile.map((value) => {
//           return (
//             <div key={value.id} className="cards">
//               <img src={value.avatar_url}></img>
//               <h2>{value.login}</h2>
//               <a href={value.html_url} target="_blank">
//                 Profile
//               </a>
//             </div>
//           );
//         })}
//       </div>
//     </div>
//   );
// }

// export default Body;



import { useEffect, useState } from "react";

function Body() {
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

  return (
    <div className="but">
      {/* 🔹 Existing input + button for multiple profiles */}
      <input
        type="number"
        className="input"
        placeholder="Number of profiles"
        value={numberOfProfile}
        onChange={(e) => setNumberOfProfile(e.target.value)}
      />
      <button onClick={() => generateProfile(Number(numberOfProfile))}>
        Search Profiles
      </button>

      {/* 🔹 New input + button for finding a single user */}
      <input
        type="text"
        className="input"
        placeholder="Enter GitHub username"
        value={searchUser}
        onChange={(e) => setSearchUser(e.target.value)}
      />
      <button onClick={() => fetchUserByName(searchUser)}>Find User</button>

      {/* 🔹 Show single user if searched */}
      {singleUser && (
        <div className="cards">
          <img src={singleUser.avatar_url} alt={singleUser.login} />
          <h2>{singleUser.login}</h2>
          <a
            href={singleUser.html_url}
            target="_blank"
            rel="noopener noreferrer"
          >
            Profile
          </a>
        </div>
      )}

      {/* 🔹 Show multiple profiles */}
      <div className="profile">
        {profile.map((value) => (
          <div key={value.id} className="cards">
            <img src={value.avatar_url} alt={value.login} />
            <h2>{value.login}</h2>
            <a
              href={value.html_url}
              target="_blank"
              rel="noopener noreferrer"
            >
              Profile
            </a>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Body;
