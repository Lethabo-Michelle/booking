import image from "../assets/images/image.jpeg";

function Header() {
  return (
    <>
      <div className="flex justify-between items-center">
        <img className="w-10 h-10 rounded-full" src={image} alt="" />
        <div className="flex justify-center items-center bg-white px-3 rounded-full">
          <p>Abuja, Nigeria</p>
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="2em"
            height="2em"
            viewBox="0 0 24 24"
          >
            <title>down-small-line</title>
            <path
              fill="currentColor"
              d="m12 12.414l2.121-2.121c.149-.131.254-.207.449-.259c.73-.196 1.42.494 1.224 1.225c-.052.194-.128.299-.258.448l-2.829 2.828c-.43.378-.984.378-1.414 0l-2.829-2.828c-.297-.34-.393-.801-.158-1.207c.339-.588 1.091-.63 1.573-.207Z"
            />
          </svg>
        </div>
        <div className="bg-white p-2 rounded-full">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="1.5em"
            height="1.5em"
            viewBox="0 0 24 24"
          >
            <title>bell-outline</title>
            <path
              fill="currentColor"
              d="M10 21h4c0 1.1-.9 2-2 2s-2-.9-2-2m11-2v1H3v-1l2-2v-6c0-3.1 2-5.8 5-6.7V4c0-1.1.9-2 2-2s2 .9 2 2v.3c3 .9 5 3.6 5 6.7v6zm-4-8c0-2.8-2.2-5-5-5s-5 2.2-5 5v7h10z"
            />
          </svg>
        </div>
      </div>
    </>
  );
}

export default Header;
