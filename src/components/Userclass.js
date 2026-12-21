import React from "react";

class Userclass extends React.Component{
    constructor(props){
        super(props);
        console.log("parent consturctor");
        this.state ={
            count:0
        }
    }
    componentDidMount(){
        console.log("component will mount");
    }
    render(){
        console.log("parent render");
        return(
            <div className="user">
                Hello {this.props.name} from class component
                <button onClick={()=>this.setState({count:this.state.count+1})}>Count {this.state.count}</button>
            </div>
        )
    }
}
export default Userclass;