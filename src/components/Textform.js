import React, {useState} from 'react'

export default function Textform(props) {
    const [text, setText] = useState('');

    const handleOnchange = (event) => {
        setText(event.target.value);
    }
    const handleUpClick = () => {
        let newText = text.toUpperCase();
        setText(newText);
        props.showAlert("converted to Uppercase!", "success");
      }
      const handleLoClick = () => {
        let newText = text.toLowerCase();
        setText(newText);
        props.showAlert("converted to Lowercase!", "success");
      } 
      const handleClearClick =() => {
        let newText = "";
        setText(newText)
        props.showAlert("Text Cleared!", "success");
      }
      const handleCopyClick= () =>{
        var text = document.getElementById("myBox");
        text.select();
        // text.setSelectionRange(0,9999);
        navigator.clipboard.writeText(text.value);
        props.showAlert("Text copied to clipboard!", "success");
    }
  return (
    <>
    <div className="container" style={{color : props.mode === 'dark'? 'white':'#042743' }}>
        <h1>{props.heading}</h1>
        <div className="mb-3">
          <textarea className="form-control" value={text} style={{backgroundColor : props.mode === 'dark'? 'grey':'white', color: props.mode === 'dark'? 'white':'#042743'}} onChange={handleOnchange} id="myBox" rows="8"></textarea>
        </div>
        <button className="btn btn-primary mx-2" onClick={handleUpClick} >Convert to Uppercase</button>
        <button className="btn btn-primary mx-2" onClick={handleLoClick} >Convert to Lowercase</button>
        <button className="btn btn-primary mx-2" onClick={handleClearClick} >Clear Text</button>
        <button className="btn btn-primary mx-2" onClick={handleCopyClick} >Copy Text</button>
    </div>
    <div className="container my-3" style={{color : props.mode === 'dark'? 'white':'#042743' }}>
      <h2>Your text summery</h2>
      <p>{text.split(" ").length} words, {text.length} characters</p>
      <p>{0.008 * text.split(" ").length} minutes read </p>
      <h2>Preview</h2>
      <p>{text.length>0?text:"Enter Your Text above to preview it here"}</p>
    </div>
    </>
  );
}
