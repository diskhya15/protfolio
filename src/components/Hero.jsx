import myPhoto from "../assets/myphoto.jpg";

export default function Hero() {
  return (
    <section id="home" className="hero">
      <div className="hero-text">
        <h1 className="fade">Hi, I'm Dikshya 👋</h1>
        <p>Frontend Developer | React Learner</p>
      </div>

      <img src={myPhoto} alt="profile" className="profile-img bounce" />
    </section>
  );
}