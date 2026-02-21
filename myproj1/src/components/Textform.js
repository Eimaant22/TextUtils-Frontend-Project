import React, { useState } from "react";

export default function Textform(props) {
  const changeToUC = () => {
    let newtext = text.toUpperCase();
    setText(newtext);
    props.showAlert("Converted to upper case", "success");
  };
  const changeToLC = () => {
    let newtext = text.toLowerCase();
    setText(newtext);
    props.showAlert("Converted to lower case", "success");
  };
  const alternatingText = () => {
    const newtext = text
      .split("")
      .map((char, index) =>
        index % 2 === 0 ? char.toLowerCase() : char.toUpperCase()
      )
      .join("");

    setText(newtext);
    props.showAlert("Converted to alternating case", "success");
  };
  const copyText = () => {
    var text = document.getElementById("myBox");
    // text.select();
    document.getSelection().removeAllRanges();
    navigator.clipboard.writeText(text.value);
  };

  const clearText = () => {
    let newtext = "";
    props.showAlert("Text has been cleared", "success");

    setText(newtext);
  };
  const handleonChange = (event) => {
    //console.log("onchange");
    setText(event.target.value);
  };

  const [text, setText] = useState("");
  return (
    <>
      <div
        className="container"
        style={{ color: props.mode === "dark" ? "white" : "black" }}
      >
        <h2 className="mb-2">{props.heading}</h2>
        <label htmlFor="myBox" className="form-label">
          Example textarea
        </label>
        <textarea
          className="form-control"
          value={text}
          style={{
            backgroundColor: props.mode === "dark" ? "grey" : "white",
            color: props.mode === "dark" ? "white" : "black",
          }}
          onChange={handleonChange}
          id="myBox"
          rows="8"
        ></textarea>
        <button disabled={text.length===0}className="btn btn-primary my-3 mx-2" onClick={changeToUC}> {/*disabled={text.length===0} to disable buttons when field is empty*/}
          Convert to UpperCase
        </button>
        <button disabled={text.length===0} className="btn btn-primary mx-2 my-3" onClick={changeToLC}>
          Convert to LowerCase
        </button>
        <button disabled={text.length===0} className="btn btn-primary my-3 mx-2" onClick={copyText}>
          Copy Text
        </button>
        <button disabled={text.length===0} className="btn btn-primary my-3 mx-2" onClick={alternatingText}>
          Convert to Alternating text
        </button>
        <button disabled={text.length===0} className="btn btn-primary my-3 mx-2" onClick={clearText}>
          Clear text
        </button>
      </div>
      <div
        className="container my-3"
        style={{ color: props.mode === "dark" ? "white" : "black" }}
      >
        <h3>Your Text Summary</h3>
        <p>
          {text.split(" ").filter((ele)=>{return ele.length!==0}).length} words, {text.length} characters
        </p>
        <p>{0.008 * text.split(" ").filter((ele)=>{return ele.length!==0}).length} Minutes</p>
        <h2>Preview</h2>
        <p>{text.length > 0 ? text : "Nothing to preview"}</p>
      </div>
    </>
  );
}
