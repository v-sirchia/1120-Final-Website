import schedule from "../data/schedule.json";

const Schedule = () => {
  return (
    <div>
      <h1>Schedule</h1>
      <ul>
        {schedule.map((event, index) => (
          <li key={index}>
            <strong>{event.place}</strong> - {event.date}
          </li>
        ))}
      </ul>
      Link to the main page: <a href="/">Main</a>
    </div>
  );
};

export default Schedule;
