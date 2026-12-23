import { useRef, useState } from "react";
import DealCard from "./DealCard";
import "../reviews/ReviewDeck.css"; // same look as reviews
import "./DealDeck.css";

function DealDeck({ deals, dishes }) {
  const [top, setTop] = useState(0);
  const [dragX, setDragX] = useState(0);
  const [dragging, setDragging] = useState(false);
  const startX = useRef(0);
  const total = deals.length;

  const next = () => setTop((old) => (old + 1) % total);
  const previous = () => setTop((old) => (old - 1 + total) % total);

  function handleDown(e) {
    if (e.target.closest("button, a")) return; // let clicks work
    startX.current = e.clientX;
    setDragging(true);
    e.currentTarget.setPointerCapture(e.pointerId);
  }

  function handleMove(e) {
    if (dragging) setDragX(e.clientX - startX.current);
  }

  function stopDrag() {
    setDragging(false);
    setDragX(0);
  }

  function handleUp() {
    if (dragging && Math.abs(dragX) > 80) next();
    stopDrag();
  }

  return (
    <div className="review-deck deal-deck">
      <div className="review-deck__stack">
        {deals.map((deal, index) => {
          const position = (index - top + total) % total;
          const isFront = position === 0;

          return (
            <div
              key={deal.id}
              className={`review-deck__card ${isFront && dragging ? "is-dragging" : ""}`}
              style={{
                zIndex: total - position,
                visibility: position > 2 ? "hidden" : "visible",
                transform: isFront
                  ? `translateX(${dragX}px) rotate(${dragX / 25}deg)`
                  : `translateY(${position * 16}px) scale(${1 - position * 0.05})`,
              }}
              inert={!isFront}
              onPointerDown={isFront ? handleDown : undefined}
              onPointerMove={isFront ? handleMove : undefined}
              onPointerUp={isFront ? handleUp : undefined}
              onPointerCancel={isFront ? stopDrag : undefined}
            >
              <DealCard deal={deal} dishes={dishes} />
            </div>
          );
        })}
      </div>

      <div className="review-deck__controls">
        <button
          type="button"
          className="review-deck__button"
          onClick={previous}
        >
          Previous
        </button>
        <span>
          {(top % total) + 1} of {total}
        </span>
        <button type="button" className="review-deck__button" onClick={next}>
          Next
        </button>
      </div>
    </div>
  );
}

export default DealDeck;
