import Searchbar from "../UI/Searchbar";
import ScheduleCard from "./ScheduleCard";

function Main() {
  return (
    <>
      <h1 className="my-4 text-xl font-semibold">
        Health solution <br /> made simple 🧑‍⚕️
      </h1>
      <Searchbar />
      <p>Upcoming Schedule</p>
      <ScheduleCard />
      <div className="flex justify-between items-center my-3">
        <p>Doctors speciality</p>
        <div className="bg-white w-20 text-center p-2 rounded-full">
          See all
        </div>
      </div>
    </>
  );
}

export default Main;
