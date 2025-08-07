import React from "react";
class User extends React.Component {
    constructor(props){
        super(props);
        
        this.state = {
        count:1,
        count2:2
    };
    }

   
    render() {
        const {name,Location} = this.props;
        const {count} = this.state;
        return (
            <div>
                <h1>Name:{name}</h1>
                <h2>Location:{Location}</h2>
                <h1>{count}</h1>
                <button onClick={()=>{
                    this.setState({
                        count:this.state.count + 1,
                })
                }}>Count +</button>
            </div>
        )
    }
}


export default User;