import React from "react";
import "../App.css";

const Background = () => {
  return (
    <div>
      {/*circles*/}
      <div className="blob blob1">◦</div>
      <div className="blob blob2">◦</div>
      <div className="blob blob3">◦</div>
      <div className="blob blob4">◦</div>
      {/*X's*/}
      <div className="x-shape x1">✕</div>
      <div className="x-shape x2">✕</div>
      <div className="x-shape x3">✕</div>
      <div className="x-shape x4">✕</div>
    </div>
  );
};

export default Background;
