function Header(props) {
  return (
    <div className="heading">
      <img
        className="images"
        src="https://logosandtypes.com/wp-content/uploads/2021/01/myntra.svg"
        height="60px"
        width="80px"
      />
      <div className="options">
        <button className="but">Men</button>
        <button className="but">Women</button>
        <button className="but">Kids</button>
        <button className="but">Home and Living</button>
        <button className="but">Beauty</button>
        <button className="but">Studios</button>
      </div>

      <input
        className="searchbar"
        placeholder="Search for product brands and more"
      ></input>

      <div className="profile">
        <button className="pro">Profile</button>
        <button className="pro">Wishlist</button>
        <button className="pro">Bag</button>
      </div>
    </div>
  );
}

export default Header;