import {Component} from "react"

class Mode extends Component{
    state={isLight:true}

    modeBtn= ()=>{
        this.setState({isLight:!this.state.isLight})
    }
    render (){
        const {isLight} =this.state
        console.log(isLight)
        return (
            < div style={{backgroundColor:isLight?"White":"Black",height:"100vh"}}>
                <h1 style={{color:isLight?"black":"white"}}>{isLight?"This is light Mode":"This is dark Mode"}

                </h1>
                <button onClick={this.modeBtn}>
                    {isLight?"Dark":"Light"}</button>
            </div>
        )
    }
}
export default Mode