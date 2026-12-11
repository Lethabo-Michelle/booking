function Searchbar() {
  return (
    <>
      <div className="flex bg-white justify-between mb-4 items-center p-2 h-12 rounded-xl">
        <div className="flex items-center gap-1 justify-center">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="1em"
            height="1m"
            viewBox="0 0 24 24"
          >
            <title>magnifier-outline</title>
            <path
              fill="currentColor"
              fill-rule="evenodd"
              d="M11.5 2.75C6.66751 2.75 2.75 6.66751 2.75 11.5C2.75 16.3325 6.66751 20.25 11.5 20.25C16.3325 20.25 20.25 16.3325 20.25 11.5C20.25 6.66751 16.3325 2.75 11.5 2.75ZM1.25 11.5C1.25 5.83908 5.83908 1.25 11.5 1.25C17.1609 1.25 21.75 5.83908 21.75 11.5C21.75 14.0605 20.8111 16.4017 19.2589 18.1982L22.5303 21.4697C22.8232 21.7626 22.8232 22.2374 22.5303 22.5303C22.2374 22.8232 21.7626 22.8232 21.4697 22.5303L18.1982 19.2589C16.4017 20.8111 14.0605 21.75 11.5 21.75C5.83908 21.75 1.25 17.1609 1.25 11.5Z"
              clip-rule="evenodd"
            />
          </svg>
          <input
            className="border-none focus:outline-none"
            type="text "
            placeholder="health package"
          />
        </div>
        <div className="w-12 px-3 py-2 bg-gray-100 rounded-xl">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="1.5em"
            height="1em"
            viewBox="0 0 24 24"
          >
            <title>sliders</title>
            <g fill="currentColor">
              <path
                fill-rule="evenodd"
                d="M1.25 6.5a3.75 3.75 0 1 1 7.5 0a3.75 3.75 0 0 1-7.5 0M5 4.25a2.25 2.25 0 1 0 0 4.5a2.25 2.25 0 0 0 0-4.5"
                clip-rule="evenodd"
              />
              <path d="M13 7.25a.75.75 0 0 1 0-1.5h9a.75.75 0 0 1 0 1.5zm-2 11a.75.75 0 0 0 0-1.5H2a.75.75 0 0 0 0 1.5z" />
              <path
                fill-rule="evenodd"
                d="M19 13.75a3.75 3.75 0 1 0 0 7.5a3.75 3.75 0 0 0 0-7.5m-2.25 3.75a2.25 2.25 0 1 1 4.5 0a2.25 2.25 0 0 1-4.5 0"
                clip-rule="evenodd"
              />
            </g>
          </svg>
        </div>
      </div>
    </>
  );
}

export default Searchbar;
