import { Component } from "react";



class Classbasedcomponent extends Component {
    state={
        showText:false,
        clor:false,
        count:0
        }
        handleclick=()=>{
            // this.state.showText=!this.state.showText;//not recommended becuase this will not re render the component
            const {showText,clor,count}=this.state;//destructuring of state;

            this.setState(//this will update the state variable
                {
                    //showText:!this.state.showText,
                    showText:!showText,
                    clor:!clor,
                    count:count+1
                }
            );
            console.log(count);
            //console.log(this.state.showText);
        }
        componentDidMount(){//this runs first after loading the page
            console.log("this is called first time on the page load");
            this.setState({
                showText:!this.state.showText,
                clor:!this.state.clor
            })
        }
        componentDidUpdate(prevProps,prevState)
        {//Called immediately after updating occurs. Not called for the initial render.
            console.log(prevProps,prevState);
            console.log(prevState,this.state);
            if(prevState.count!==this.state.count&&prevState.count===10)
            {

                this.setState(
                    {
                        ...this.state,
                        count :0
                    }
                )
            }
        }
        componentWillUnmount()
        {//Called immediately before a component is destroyed. Perform any necessary cleanup in this method, such as cancelled network requests, or cleaning up any DOM elements created in componentDidMount.
            console.log("Called immediately before a component is destroyed. Perform any necessary cleanup in this method, such as cancelled network requests, or cleaning up any DOM elements created in componentDidMount.")

        }
    render()//render returns the jsx
    {
        //console.log(state);
        const {showText,clor,count}=this.state;//destructuring of state;
        //console.log(showText,clor);/*in class based component we need to access the object and methods using this */
        return <div>
            {
                showText ?(<h3 style={{color:clor?"red":"black"}}>hllo KANIHSK</h3>):null
            }
            <button onClick={this.handleclick}>Toggle text</button>
            <h2>count is {count}"</h2>
        </div>
    }
}
export default Classbasedcomponent