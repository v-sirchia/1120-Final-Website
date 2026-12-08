import volleyball from "../images/Volleyball.png";
import quealy from "../images/Quealy-Gym-Molloy-College.jpg";
export default function Main() {
  return (
    <>
      <img src={quealy} alt="Quealy Gym" />
      <h1>Location: Quealy Gym at Molloy University</h1>
      <p>
        Are you interested in playing some volleyball? Come join us in our new
        volleyball club! We play at scrimmages and tournaments against other
        colleges across Long Island! It is such a great opportunity to learn
        skills and stay active!
      </p>
      <h2>
        Practice on Sundays from 6:30-8:00 PM and Open Gym from 8:00-10:00 PM
      </h2>
      <img src={volleyball} alt="Volleyball" />
      <a
        href="https://www.molloy.edu/"
        target="_blank"
        rel="noopener noreferrer"
      >
        Learn more about Molloy University
      </a>
      <a href="/schedule">Link to the schedule page</a>
      <a href="/interest">Link to the interest form page</a>
    </>
  );
}
