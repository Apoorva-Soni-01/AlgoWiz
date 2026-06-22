import React, { createContext, useContext, useState, useRef } from 'react';

const VisualizerContext = createContext();

export const VisualizerProvider = ({ children }) => {
  const [currentAlgo, setCurrentAlgo] = useState('bubble');
  const [array, setArray] = useState([]);
  const [arraySize, setArraySize] = useState(30);
  const [delay, setDelay] = useState(50);
  const [running, setRunning] = useState(false);
  const [paused, setPaused] = useState(false);
  const [status, setStatus] = useState('idle'); // idle | running | paused | done
  const [stepText, setStepText] = useState('Press Start to begin visualization');
  const [stepCount, setStepCount] = useState(null);

  const timerRef = useRef(null);
  const animStepsRef = useRef([]);
  const stepIdxRef = useRef(0);

  return (
    <VisualizerContext.Provider
      value={{
        currentAlgo, setCurrentAlgo,
        array, setArray,
        arraySize, setArraySize,
        delay, setDelay,
        running, setRunning,
        paused, setPaused,
        status, setStatus,
        stepText, setStepText,
        stepCount, setStepCount,
        timerRef,
        animStepsRef,
        stepIdxRef,
      }}
    >
      {children}
    </VisualizerContext.Provider>
  );
};

export const useVisualizer = () => useContext(VisualizerContext);
