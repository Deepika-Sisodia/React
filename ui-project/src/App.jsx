import Section1 from "./components/section1/Section1"



const App = () => {
  const users = [
    {img:'https://plus.unsplash.com/premium_photo-1681074963522-00ca908dce4e?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D', intro:'', tag:'Satisfied', color:'red'},
    {img:'https://plus.unsplash.com/premium_photo-1661765213398-c51562d8ce3c?q=80&w=626&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D', intro:'', tag:'Underserved', color:'purple'},
    {img:'https://plus.unsplash.com/premium_photo-1661722474131-c068da09e132?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NzN8fHdvcmtpbmclMjBwcm9mZXNzaW9uYWxzJTIwcHJvZmlsZSUyMHBpY3xlbnwwfHwwfHx8MA%3D%3D', intro:'', tag:'Underbanked', color:'green'}
  ]
  return (
    <div>
      <Section1 users={users}/>

    </div>
  )
}

export default App