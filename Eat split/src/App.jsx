import "./App.css";
import Tom from "./assets/download.png";

const initialFrends = [
  {
    id: 1,
    name: "Clear",
    image: Tom,
    balance: -7,
  },
  {
    id: 2,
    name: "Tom",
    image: Tom,
    balance: 10,
  },
  {
    id: 3,
    name: "Jack",
    image: Tom,
    balance: 5,
  },
  {
    id: 4,
    name: "Helena",
    image: Tom,
    balance: -7,
  },
];
function App() {
  return (
    <div className="app">
      <div className="sidebar">
        <FriendsList />
      </div>
    </div>
  );
}

export default App;

function FriendsList() {
  const friends = initialFrends;
  return (
    <ul>
      {friends.map((friend) => (
        <Friend friend={friend} key={friend.id} />
      ))}
    </ul>
  );
}

function Friend({ friend }) {
  return (
    <>
      <li>
        <div className="friend">
          <img src={friend.image} alt={friend.name} />
          <span>
            <h3>{friend.name}</h3>

            {friend.balance < 0 && (
              <p className="red">
                you owe {friend.name}{" "}
                {Math.abs(friend.balance)}$
              </p>
            )}

            {friend.balance > 0 && (
              <p className="green"> 
                owes you {friend.name}{" "}
                {Math.abs(friend.balance)}$
              </p>
            )}

            {friend.balance === 0 && (
              <p className="green">
                you and {friend.name}
                are even
              </p>
            )}
          </span>
          <button className="button">select</button>
        </div>
      </li>
    </>
  );
}
