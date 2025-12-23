import './App.css'
function App(){
  //jsx 只能有一个根元素，或者使用<></>(Fragment)
  //jsx 要求每个元素必须又一个结束标签
  //jsx对属性要求：
  //1.class=>className
  //style要写成js对象（不能是字符串） key采用驼峰式命名法
  //3.for 要改为htmlFor 因为for是js的关键字
  //4.事件处理 onClick => onclick
  const styleH2={ color:'purple',fontSize:'40px' }
  //1.不传递参数
  function handleClick(){
    alert('clicked')
  }
  //2.只想传参，不要事件对象event
  function handleClick1(x:string){
    console.log(x)
    alert('click')
  }
  //3.想要事件对象和传参 可以使用箭头函数
  function handleClick2(event:React.MouseEvent<HTMLDivElement>,x:string){
    console.log((event.target as HTMLDivElement).innerHTML,x)
    alert('click')
  }
  return (
    <div>
      <h1>Hello world!</h1>
      {/* 1.不传递参数 */}
      <div className="card" onClick={handleClick}>
        <h2 style={styleH2}>Hello card!</h2>
      </div>
      {/* 2.只想传参，不要事件对象event，使用箭头函数 */}
      <div className="card" onClick={()=>handleClick1('hello')}>
        <h2 style={styleH2}>Hello card1!</h2>
      </div>
      {/* 3.想要事件对象和传参 可以使用箭头函数 */}
      <div className="card" onClick={(event)=>handleClick2(event,'hello2')}>
        <h2 style={styleH2}>Hello card2!</h2>
      </div>
      <ul>
        <li>
          <label htmlFor="username1">用户名：</label>
          <input type="text" id="username1" />
        </li>
      </ul>
    </div>
  )
}

export default App