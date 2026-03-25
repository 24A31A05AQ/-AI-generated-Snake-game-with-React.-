import React, { useState, useEffect, useCallback, useRef } from 'react';

const GRID_SIZE = 20;
const INITIAL_SNAKE = [{ x: 10, y: 10 }];
const INITIAL_DIRECTION = { x: 0, y: -1 };
const INITIAL_SPEED = 150;

type Point = { x: number; y: number };

export default function SnakeGame() {
  const [snake, setSnake] = useState<Point[]>(INITIAL_SNAKE);
  const [direction, setDirection] = useState<Point>(INITIAL_DIRECTION);
  const [food, setFood] = useState<Point>({ x: 5, y: 5 });
  const [gameOver, setGameOver] = useState(false);
  const [score, setScore] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  // Use a ref to store the latest direction to prevent rapid double-turns
  const directionRef = useRef(INITIAL_DIRECTION);

  const generateFood = useCallback((currentSnake: Point[]) => {
    let newFood: Point;
    while (true) {
      newFood = {
        x: Math.floor(Math.random() * GRID_SIZE),
        y: Math.floor(Math.random() * GRID_SIZE),
      };
      // Ensure food doesn't spawn on the snake
      const onSnake = currentSnake.some(
        (segment) => segment.x === newFood.x && segment.y === newFood.y
      );
      if (!onSnake) break;
    }
    return newFood;
  }, []);

  const resetGame = () => {
    setSnake(INITIAL_SNAKE);
    setDirection(INITIAL_DIRECTION);
    directionRef.current = INITIAL_DIRECTION;
    setFood(generateFood(INITIAL_SNAKE));
    setGameOver(false);
    setScore(0);
    setIsPaused(false);
  };

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // Don't interfere if user is focused on a button or input
      if (document.activeElement?.tagName === 'BUTTON' || document.activeElement?.tagName === 'INPUT') {
        return;
      }

      // Prevent default scrolling for arrow keys
      if (["ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight", " "].includes(e.key)) {
        e.preventDefault();
      }

      if (gameOver) {
        if (e.key === 'Enter') resetGame();
        return;
      }

      if (e.key === ' ') {
        setIsPaused((p) => !p);
        return;
      }

      const currentDir = directionRef.current;
      switch (e.key) {
        case 'ArrowUp':
        case 'w':
        case 'W':
          if (currentDir.y !== 1) setDirection({ x: 0, y: -1 });
          break;
        case 'ArrowDown':
        case 's':
        case 'S':
          if (currentDir.y !== -1) setDirection({ x: 0, y: 1 });
          break;
        case 'ArrowLeft':
        case 'a':
        case 'A':
          if (currentDir.x !== 1) setDirection({ x: -1, y: 0 });
          break;
        case 'ArrowRight':
        case 'd':
        case 'D':
          if (currentDir.x !== -1) setDirection({ x: 1, y: 0 });
          break;
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [gameOver]);

  useEffect(() => {
    if (gameOver || isPaused) return;

    const moveSnake = () => {
      setSnake((prevSnake) => {
        const head = prevSnake[0];
        const newHead = {
          x: head.x + direction.x,
          y: head.y + direction.y,
        };

        // Update the ref to the direction we actually moved
        directionRef.current = direction;

        // Check wall collision
        if (
          newHead.x < 0 ||
          newHead.x >= GRID_SIZE ||
          newHead.y < 0 ||
          newHead.y >= GRID_SIZE
        ) {
          setGameOver(true);
          return prevSnake;
        }

        // Check self collision
        if (
          prevSnake.some(
            (segment) => segment.x === newHead.x && segment.y === newHead.y
          )
        ) {
          setGameOver(true);
          return prevSnake;
        }

        const newSnake = [newHead, ...prevSnake];

        // Check food collision
        if (newHead.x === food.x && newHead.y === food.y) {
          setScore((s) => s + 10);
          setFood(generateFood(newSnake));
        } else {
          newSnake.pop();
        }

        return newSnake;
      });
    };

    const speed = Math.max(50, INITIAL_SPEED - Math.floor(score / 50) * 10);
    const intervalId = setInterval(moveSnake, speed);

    return () => clearInterval(intervalId);
  }, [direction, food, gameOver, isPaused, score, generateFood]);

  return (
    <div className="flex flex-col items-center justify-center w-full max-w-2xl mx-auto p-4 screen-tear">
      <div className="flex justify-between w-full mb-4 px-4 py-2 bg-black border-4 border-[#ff00ff] items-center">
        <div 
          className="text-[#00ffff] font-digital text-3xl md:text-4xl tracking-widest glitch-effect"
          data-text={`DATA: ${score}`}
        >
          DATA: <span className="text-white">{score}</span>
        </div>
        <div className="text-[#ff00ff] font-digital text-2xl md:text-3xl tracking-widest">
          {isPaused ? <span className="text-white bg-[#ff00ff] px-2 glitch-effect" data-text="HALTED">HALTED</span> : 'ACTIVE'}
        </div>
      </div>

      <div className="relative p-2 bg-black border-4 border-[#00ffff]">
        <div 
          className="bg-black relative"
          style={{
            display: 'grid',
            gridTemplateColumns: `repeat(${GRID_SIZE}, 1fr)`,
            gridTemplateRows: `repeat(${GRID_SIZE}, 1fr)`,
            width: 'min(80vw, 500px)',
            height: 'min(80vw, 500px)',
          }}
        >
          {/* Grid lines */}
          <div className="absolute inset-0 pointer-events-none" 
               style={{
                 backgroundImage: 'linear-gradient(to right, #00ffff 1px, transparent 1px), linear-gradient(to bottom, #00ffff 1px, transparent 1px)',
                 backgroundSize: 'calc(100% / 20) calc(100% / 20)',
                 opacity: 0.2
               }} 
          />

          {/* Snake */}
          {snake.map((segment, index) => {
            const isHead = index === 0;
            return (
              <div
                key={`${segment.x}-${segment.y}-${index}`}
                className={`${isHead ? 'bg-[#ff00ff]' : 'bg-[#ff00ff]/70'} border border-black`}
                style={{
                  gridColumnStart: segment.x + 1,
                  gridRowStart: segment.y + 1,
                }}
              />
            );
          })}

          {/* Food */}
          <div
            className="bg-[#00ffff] border border-black animate-pulse"
            style={{
              gridColumnStart: food.x + 1,
              gridRowStart: food.y + 1,
            }}
          />

          {/* Game Over Overlay */}
          {gameOver && (
            <div className="absolute inset-0 bg-black/90 flex flex-col items-center justify-center z-20">
              <h2 className="text-4xl md:text-6xl font-pixel text-[#ff00ff] mb-4 glitch-effect text-center leading-tight" data-text="CRITICAL FAILURE">
                CRITICAL<br/>FAILURE
              </h2>
              <p className="text-[#00ffff] font-digital text-4xl mb-8 bg-black border-2 border-[#00ffff] px-4 py-2">
                DATA_LOST: <span className="text-white">{score}</span>
              </p>
              <button
                onClick={resetGame}
                className="px-8 py-3 bg-[#ff00ff] text-black font-pixel text-xl hover:bg-[#00ffff] transition-none border-4 border-white"
              >
                REBOOT_SYS
              </button>
            </div>
          )}
        </div>
      </div>
      
      <div className="mt-6 text-[#00ffff] font-digital text-2xl text-center bg-black border-2 border-[#ff00ff] p-2">
        INPUT: <span className="text-white">ARROWS/WASD</span> | INTRPT: <span className="text-white">SPACE</span>
      </div>
    </div>
  );
}
