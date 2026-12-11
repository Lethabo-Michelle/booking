import image from "../assets/images/image.jpeg";

function DoctorCard() {
  return (
    <>
      <div className="bg-white my-5 flex items-center gap-2">
        <img className="h-10 w-10 rounded-full" src={image} alt="" />
        <div className="items-left">
          <p>Micah Felix</p>
          <div className="flex items-center">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="1em"
              height="1em"
              viewBox="0 0 24 24"
            >
              <title>star</title>
              <path
                fill="#ffb000"
                d="m5.825 21l1.625-7.025L2 9.25l7.2-.625L12 2l2.8 6.625l7.2.625l-5.45 4.725L18.175 21L12 17.275z"
              />
            </svg>
            <p>4.9</p>
            <p>Cardiologist</p>
          </div>
        </div>
      </div>
    </>
  );
}

export default DoctorCard;
