export default function Controls({ status, setStatus }) {
  async function stopSim() {
    if (!status) {
      return;
    }
    try {
      const res = await fetch("http://localhost:4000/simulation/stop", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({}),
      });
      if (!res.ok) {
        throw new Error(`Response status: ${res.status}`);
      }
      const data = await res.json();
      setStatus(data.isRunning);
    } catch (e) {
      console.error(e.message);
    }
  }

  async function startSim() {
    if (status) {
      return;
    }
    try {
      const res = await fetch("http://localhost:4000/simulation/start", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({}),
      });
      if (!res.ok) {
        throw new Error(`Response status: ${res.status}`);
      }
      const data = await res.json();
      setStatus(data.isRunning);
    } catch (e) {
      console.error(e.message);
    }
  }

  async function resetSim() {
    try {
      const res = await fetch("http://localhost:4000/simulation/reset", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({}),
      });
      if (!res.ok) {
        throw new Error(`Response status: ${res.status}`);
      }

      const data = await res.json();
      setStatus(data.isRunning);
    } catch (e) {
      console.error(e.message);
    }
  }
  return (
    <div className="control-container">
      <div className="inner-con">
        <button onClick={stopSim}>
          <svg
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M10.65 19.11V4.89C10.65 3.54 10.08 3 8.64 3H5.01C3.57 3 3 3.54 3 4.89V19.11C3 20.46 3.57 21 5.01 21H8.64C10.08 21 10.65 20.46 10.65 19.11Z"
              fill="#292D32"
            />
            <path
              d="M21 19.11V4.89C21 3.54 20.43 3 18.99 3H15.36C13.93 3 13.35 3.54 13.35 4.89V19.11C13.35 20.46 13.92 21 15.36 21H18.99C20.43 21 21 20.46 21 19.11Z"
              fill="#292D32"
            />
          </svg>
        </button>
        <button onClick={startSim}>
          <svg
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M4 12V8.44002C4 4.02002 7.13 2.21002 10.96 4.42002L14.05 6.20002L17.14 7.98002C20.97 10.19 20.97 13.81 17.14 16.02L14.05 17.8L10.96 19.58C7.13 21.79 4 19.98 4 15.56V12Z"
              fill="#292D32"
              stroke="#292D32"
              strokeWidth="1.5"
              strokeMiterlimit="10"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </button>
        <button onClick={resetSim}>
          <svg
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M9.11 5.08002C9.98 4.82002 10.94 4.65002 12 4.65002C16.79 4.65002 20.67 8.53002 20.67 13.32C20.67 18.11 16.79 21.99 12 21.99C7.21 21.99 3.33 18.11 3.33 13.32C3.33 11.54 3.87 9.88002 4.79 8.50002"
              stroke="#292D32"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              d="M7.87 5.32L10.76 2"
              stroke="#292D32"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              d="M7.87 5.32001L11.24 7.78001"
              stroke="#292D32"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </button>
      </div>
      <div className="inner-con">
        <button>Random Delays</button>
        <button>Clear Delays</button>
      </div>
    </div>
  );
}
