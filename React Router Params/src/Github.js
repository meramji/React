import { useEffect, useState } from "react";
import { useParams } from "react-router";

function Github() {
  const { name } = useParams();
  const [Profile, setProfile] = useState(null);

  async function fetchuser() {
    const response = await fetch(`https://api.github.com/users/${name}`);
    const data = await response.json();
    setProfile(data);
  }

  useEffect(() => {
    fetchuser();
  }, [name]);

  return (
    <>
      <h1>Github Profile Finder</h1>
      <div>
        <img src={Profile?.avatar_url}></img>
        <h2>{Profile?.login}</h2>
      </div>
    </>
  );
}
export default Github;
