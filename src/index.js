import React, { useState } from "react";
import ReactDOM from "react-dom/client";
import NavBar from "./components/NavBar";
import Textform from "./components/Textform";
import './index.css';
import Alert from "./components/Alert";
 
function App(){
  const[mode,setMode] = useState('light');
  const[alert, setAlert] = useState(null);

  const showAlert = (message, type) => {
    setAlert({
      msg : message,
      type: type
    })
    setTimeout(() => {
      setAlert(null);
    }, 1500);
  }

  const toggleMode =() =>{
    if(mode === 'light'){
      setMode('dark');
      document.body.style.backgroundColor = '#042743';
      showAlert("Dark Mode has been enabled", "success");
    }
    else{
      setMode('light');
      document.body.style.backgroundColor = 'white';
      showAlert("Light Mode has been enabled", "success");
    }
  }
  return (
    <>
    <NavBar title="TextUtils" mode={mode} toggleMode={toggleMode}/>
    <Alert alert={alert} />
    <div className="container my-3" >
      <Textform showAlert={showAlert} heading="Enter the text to Analyze below : " mode={mode}/>
      {/* <About/> */}
    </div>
    </>
  );
}

// export default App;
const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(<App/>);