import myPhoto from "../assets/myphoto.jpg";

export default function Home() {
  return (
    <div>
      <img src={myPhoto} alt="profile" className="profile-img" />
      <h1>Hello, I am Dikshya</h1>
    </div>
  );
}