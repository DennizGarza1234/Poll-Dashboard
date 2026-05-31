import { useState, useEffect, useRef } from "react";
import { Chart } from "chart.js/auto";

function App() {
  const [votes, setVotes] = useState({
    React: 0,
    Vue: 0,
    Angular: 0,
  });

  const canvasRef = useRef(null);
  const chartInstanceRef = useRef(null);

  const castVote = (framework) => {
    setVotes((prevVotes) => ({
      ...prevVotes,
      [framework]: prevVotes[framework] + 1,
    }));
  };

  useEffect(() => {
    const voteData = [votes.React, votes.Vue, votes.Angular];

    // Create chart only once
    if (!chartInstanceRef.current) {
      chartInstanceRef.current = new Chart(canvasRef.current, {
        type: "bar",
        data: {
          labels: ["React", "Vue", "Angular"],
          datasets: [
            {
              label: "Votes",
              data: voteData,
              backgroundColor: [
                "rgba(97, 218, 251, 0.8)",
                "rgba(65, 184, 131, 0.8)",
                "rgba(221, 27, 22, 0.8)",
              ],
              borderWidth: 1,
            },
          ],
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          plugins: {
            legend: {
              labels: {
                font: {
                  size: 14,
                },
              },
            },
          },
          layout: {
            padding: {
              top: 20,
              bottom: 10,
            },
          },
          scales: {
            y: {
              beginAtZero: true,
              ticks: {
                precision: 0,
              },
            },
          },
        },
      });
    } else {
      // Update existing chart instead of creating a new one
      chartInstanceRef.current.data.datasets[0].data = voteData;
      chartInstanceRef.current.update();
    }

    // Creating a new Chart instance on every render without
    // destroying the previous one causes Chart.js to attach
    // multiple handlers to the same canvas, resulting in
    // memory leaks and canvas rendering errors.

    return () => {
      if (chartInstanceRef.current) {
        chartInstanceRef.current.destroy();
        chartInstanceRef.current = null;
      }
    };
  }, [votes]);

  return (
    <div
      style={{
        maxWidth: "900px",
        margin: "0 auto",
        padding: "30px",
        textAlign: "center",
        fontFamily: "Arial, sans-serif",
      }}
    >
      <h1
        style={{
          fontSize: "2.5rem",
          color: "#ffffff",
          marginBottom: "10px",
        }}
      >
        Favorite JavaScript Framework Poll
      </h1>

      <p
        style={{
          color: "#666",
          marginBottom: "30px",
          fontSize: "1.1rem",
        }}
      >
        Vote for your favorite framework and watch the chart update in real time.
      </p>

      <div style={{ marginBottom: "25px" }}>
        <button
          onClick={() => castVote("React")}
          style={{
            margin: "8px",
            padding: "12px 24px",
            fontSize: "1rem",
            cursor: "pointer",
          }}
        >
          Vote React
        </button>

        <button
          onClick={() => castVote("Vue")}
          style={{
            margin: "8px",
            padding: "12px 24px",
            fontSize: "1rem",
            cursor: "pointer",
          }}
        >
          Vote Vue
        </button>

        <button
          onClick={() => castVote("Angular")}
          style={{
            margin: "8px",
            padding: "12px 24px",
            fontSize: "1rem",
            cursor: "pointer",
          }}
        >
          Vote Angular
        </button>
      </div>

      <div
        style={{
          display: "flex",
          justifyContent: "center",
          gap: "30px",
          marginBottom: "30px",
          fontWeight: "bold",
          fontSize: "1.1rem",
        }}
      >
        <span>React: {votes.React}</span>
        <span>Vue: {votes.Vue}</span>
        <span>Angular: {votes.Angular}</span>
      </div>

      <div
        style={{
          height: "400px",
          backgroundColor: "#ffffff",
          borderRadius: "12px",
          padding: "20px",
          boxShadow: "0 2px 8px rgba(0,0,0,0.15)",
        }}
      >
        <canvas ref={canvasRef}></canvas>
      </div>
    </div>
  );
}

export default App;