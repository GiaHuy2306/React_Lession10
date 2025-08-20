import React, { useState } from "react";
import ListCourse from "./components/PTIT_CNTT2_IT201_Session10_Bai01/ListCourse";
import Calculation from "./components/PTIT_CNTT2_IT201_Session10_Bai02/Calculation";
import UserInfor from "./components/PTIT_CNTT2_IT201_Session10_Bai03/UserInfor";
import ColorBox from "./components/PTIT_CNTT2_IT201_Session10_Bai04/ColorBox";
import FormatName from "./components/PTIT_CNTT2_IT201_Session10_Bai05/FormatName"; 
import AdminIndex from "./components/PTIT_CNTT2_IT201_Session10_Bai06/AdminIndex";
import UserLayout from "./components/PTIT_CNTT2_IT201_Session10_Bai07/UserLayout";
import "./App.css";

function App() {
  const [exercise, setExercise] = useState(1);

  return (
    <div>
      <h1>Chọn bài tập</h1>
      <button onClick={() => setExercise(1)}>Bài 1</button>
      <button onClick={() => setExercise(2)}>Bài 2</button>
      <button onClick={() => setExercise(3)}>Bài 3</button>
      <button onClick={() => setExercise(4)}>Bài 4</button>
      <button onClick={() => setExercise(5)}>Bài 5</button>
      <button onClick={() => setExercise(6)}>Bài 6</button>
      <button onClick={() => setExercise(7)}>Bài 7</button>


      <hr />

      {exercise === 1 && <ListCourse />}
      {exercise === 2 && <Calculation />}
      {exercise === 3 && <UserInfor />}
      {exercise === 4 &&
      <div className="color-container">
        <ColorBox color = "red"/>
        <ColorBox color = "blue"/>
        <ColorBox color = "green"/>
        </div>
      }
      {exercise === 5 && <FormatName />}
      {exercise === 6 && <AdminIndex />}
      {exercise === 7 && <UserLayout />}
    </div>
  );
}

export default App;
