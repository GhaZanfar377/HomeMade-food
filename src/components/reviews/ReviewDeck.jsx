import { useRef, useState } from "react";
import ReviewCard from "./ReviewCard";
import "./ReviewDeck.css";

function ReviewDeck({ reviews, getLabel }) {
  const [top, setTop] = useState(0); // which card is in front
  const [dragX, setDragX] = useState(0); // how far it is dragged
  const [dragging, setDragging] = useState(false);
  const startX = useRef(0);
  const total = reviews.length;

  const next = () => setTop((old) => (old + 1) % total);
  const previous = () => setTop((old) => (old - 1 + total) % total);

  function handleDown(e) {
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
    <div className="review-deck">
      <div className="review-deck__stack">
        {reviews.map((review, index) => {
          const position = (index - top + total) % total; // 0 = front
          const isFront = position === 0;

          return (
            <div
              key={review.id}
              className={`review-deck__card ${isFront && dragging ? "is-dragging" : ""}`}
              style={{
                zIndex: total - position,
                visibility: position > 2 ? "hidden" : "visible",
                transform: isFront
                  ? `translateX(${dragX}px) rotate(${dragX / 25}deg)`
                  : `translateY(${position * 16}px) scale(${1 - position * 0.05})`,
              }}
              aria-hidden={!isFront}
              onPointerDown={isFront ? handleDown : undefined}
              onPointerMove={isFront ? handleMove : undefined}
              onPointerUp={isFront ? handleUp : undefined}
              onPointerCancel={isFront ? stopDrag : undefined}
            >
              <p className="review-deck__label">{getLabel(review)}</p>
              <ReviewCard review={review} />
            </div>
          );
        })}
      </div>

      {/* Buttons for keyboard users */}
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

export default ReviewDeck;
