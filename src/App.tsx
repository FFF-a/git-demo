import React from 'react'

const App: React.FC=()=>{
    const str='冬天到了，我要去旅游'
    const flag=true
    function demo(){
        return 'demo'
    }
  return (
    <div>
      <h1>js表达式</h1>
      <ul>
        <li>{str}</li>
        <li>{demo()}</li>
        <li>
            {
                flag ? <p>你好</p>: <p>再见</p>
            }
        </li>
        <li>{flag && <p>俺想你</p>}</li>
      </ul>
    </div>
  )
}

export default App