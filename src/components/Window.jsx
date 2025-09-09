import React, { useEffect, useCallback, useState, useRef } from 'react';

const Window = ({
	isOpen,
  onClose,
  children,
}) => {
	const [isDragging, setIsDragging] = useState(false);

  const [position, setPosition] = useState({
    x: 0,
    y: 0,
  });

  const startPos = useRef({ x: 0, y: 0 });
  const popupRef = useRef(null);

  const onMouseMove = useCallback(
    (e) => {
      if (!isDragging) return;
      setPosition({
        x: e.clientX - startPos.current.x,
        y: e.clientY - startPos.current.y,
      });
    },
    [isDragging]
  );

  const onMouseUp = () => {
    setIsDragging(false);
  };

  const onMouseDown = (e) => {
    e.stopPropagation();
    setIsDragging(true);
    startPos.current = { x: e.clientX - position.x, y: e.clientY - position.y };
  };

  useEffect(() => {
    window.addEventListener("mousemove", onMouseMove);
    window.addEventListener("mouseup", onMouseUp);
    return () => {
      window.removeEventListener("mousemove", onMouseMove);
      window.removeEventListener("mouseup", onMouseUp);
    };
  }, [onMouseMove]);

  useEffect(() => {
    if (!isOpen) {
      setPosition({ x: 0, y: 0 });
    }
  }, [isOpen]);

  if (!isOpen) return null;

	return (
		<div 
			className="window" ref={popupRef} 
			onClick={(e) => e.stopPropagation()}
			style={{ transform: `translate(${position.x}px, ${position.y}px)` }}
		>
      <div className="title-bar" onMouseDown={onMouseDown}>
        <button aria-label="Close" className="close" onClick={onClose}></button>
        <h1 className="title">Window With Stuff</h1>
        <button aria-label="Resize" className="resize"></button>
      </div>
      <div className="separator"></div>

      <div className="window-pane">
        Woo I got stuff in me!
      </div>
    </div>
	);
}

export default Window;