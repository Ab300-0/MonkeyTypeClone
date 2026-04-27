import React, { useEffect, useState } from "react";
import './App.css'

const App = () => {
  
  const [typingText, settypingText] = useState(
    "This is the sample paragraph for reference."
  );

  const [input, setinput] = useState("");
  const [wpm, setwpm] = useState(0);
  const [startTime, setstartTime] = useState(null);
  const [isFinish, setisFinish] = useState(false);

  //start the timer
  let handleChange = (e) => {
    const value = e.target.value;
    if (startTime == null && value.length === 1) {
      setstartTime(Date.now());
    }
    if (value === typingText) {
      setisFinish(true);
    }
    setinput(value);
  };

  //calculate wpm
  useEffect(()=>{
    if(isFinish && startTime){
      const endTime=Date.now();
      const timeTakenInMin=(endTime-startTime)/60000;
      const wordCount=typingText.split(' ').length;
      const calculatedWpm=Math.round(wordCount/timeTakenInMin);
      console.log(calculatedWpm)
      setwpm(calculatedWpm);
    }
  },[isFinish,startTime,typingText])

  //Highlight correct and wrong chars
  const renderText = ()=>{
    return typingText.split('').map(
      (char,idx)=>{
            let color='';
            if(idx<input.length){
            color= char===input[idx]? 'text-green-500':'text-red-500'
            }
            return (<span key={idx} className={`${color}`}>{char}</span>)
      }
    )
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-black p-6">
      <div className="bg-gray-600 text-white p-8 w-full max-w-xl rounded shadow-md">
        <h1 className="text-center font-bold text-2xl mb-4 ">
          MonkeyTypeClone
        </h1>
        <p className="text-lg text-center mb-4">{renderText()}</p>
        <input
          type="text"
          className="w-full p-2 border-white bg-black rounded mb-4 text-lg"
          placeholder="Type here..."
          autoFocus
          onChange={handleChange}
        />

        {isFinish && (
          <div className="text-xl font-semibold text-white">
            Your WPM : {wpm}
          </div>
        )}

      </div>
    </div>
  );
};

export default App;
