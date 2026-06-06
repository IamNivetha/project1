import  React ,{useState} from 'react'

function Calculator() {
    const [num1,setNum1] = useState("");
    const [num2,setNum2] = useState("");
    const [result,setResult] = useState(0);
    function add()
    {
      setResult(Number(num1)+Number(num2));

    }
    function sub()
    {
      setResult(Number(num1)-Number(num2));
    }
    function Mul()
    {
      setResult(Number(num1)*Number(num2));
    }
    function Div()
    {
      if(Number(num2) === 0)
      {
        setResult("can not divide by zero");
      }
      else{
        setResult(Number(num1)/Number(num2));
      }
    }
  return (
    <div>
      <input type ="text" placeholder = "enter the first element"
      value = {num1}
      onChange = {(e) =>setNum1(e.target.value)}
      />
      <input type ="text" placeholder = "enter the second element"
      value = {num2}
      onChange = {(e) =>setNum2(e.target.value)}
      />
      <p>Result: {result}</p>
      <button onClick = {add}>+</button>
      <button onClick = {sub}>-</button>
      <button onClick = {Mul}>*</button>
      <button onClick = {Div}>/</button>
    </div>
  )
}

export default Calculator
