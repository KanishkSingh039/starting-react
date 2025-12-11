
import './App.css'
import Classbasedcomponent from './components/class-based-component'
import Functionalcomponent from './components/functinal-component'
import User from './users'
import Text from './components/contextprac/text'
import Contextbutton from './components/contextprac/button'
import UseReducer from './usereducer'
import Form from './components/form'
import Registercomponent from './components/registerpage'
import Logincomponent from './components/loginpage'
function App() {

  return (
    <div>
      {/* <h3>hello</h3> */}
      {/* <Classbasedcomponent/>*/}
      {/* <Functionalcomponent/>  */}
      {/* <User/> */}
      {/* <Text/>
      <Contextbutton/> */}
      {/* <UseReducer/> */}
      {/* <Form/> */}
        <div style={{display:'flex', gap:'80px'}}> 
          <Logincomponent/>
        <Registercomponent/>
        </div>
    </div>
  )
}

export default App
