import {Component} from "react"
class Counter extends Component{
    // constructor(props){
    //     super(props)
    //     this.state={count:0}
    // }
    state={count:10}
    onIncBtn=()=>{
        this.setState({count:this.state.count+1})
    }
    onDecBtn=()=>{
        this.setState({count:this.state.count-1})
    }
render(){
    const{count}=this.state
  return(

    <div className="bg">
      <div className="card">
        <h1 className="heading">Counter</h1>
        <p className="Counter">{this.state.count}</p>
        <div>
          <button className="btn" onClick={this.onIncBtn}>Increment</button>
        <button className="btn" onClick={()=>this.setState({count:0})}>Reset</button>
        <button className="btn" onClick={this.onDecBtn}>Decrement</button>
        </div>
      </div>
    </div>
  )
}


}
export default Counter