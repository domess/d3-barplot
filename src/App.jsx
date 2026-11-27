//import heroImg from './assets/hero.png'
//import reactLogo from './assets/react.svg'
//import viteLogo from './assets/vite.svg'
import "./App.css";
import { useRef } from "react";
import { Barplot } from "./Barplot";
import { useDimensions } from "./useDimensions";

const data = [
  { country: "United States", students: 68 },
  { country: "France", students: 21 },
  { country: "United Kingdom", students: 21 },
  { country: "Germany", students: 20 },
  { country: "Switzerland", students: 13 },
  { country: "Spain", students: 10 },
  { country: "Netherlands", students: 9 },
  { country: "India", students: 9 },
  { country: "Singapore", students: 8 },
  { country: "Ireland", students: 8 },
  { country: "Sweden", students: 7 },
  { country: "Australia", students: 7 },
  { country: "Canada", students: 6 },
  { country: "Finland", students: 5 },
  { country: "Mexico", students: 4 },
  { country: "Brazil", students: 4 },
  { country: "Saudi Arabia", students: 3 },
  { country: "Romania", students: 3 },
  { country: "Philippines", students: 3 },
  { country: "New Zealand", students: 3 },
];

// D3 handles the math (scales) and React handles the rendering — see Barplot.jsx
function App() {
  // Measure the chart container so the barplot can fill the available width
  const chartRef = useRef(null);
  const { width } = useDimensions(chartRef);
  // Height grows with width, but never so small that the 20 bars get cramped
  const height = Math.max(400, width * 0.6);

  return (
    <>
      <h1 className="chart-title">
        Where do the students in the D3 Loves React course come from?
      </h1>
      <div ref={chartRef} className="chart-container">
        {width > 0 && <Barplot data={data} width={width} height={height} />}
      </div>
    </>
  );
}

export default App;
