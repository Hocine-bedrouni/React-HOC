import React, {Component} from 'react';
import Vegeta from "./Components/Vegeta";
import './App.css';
import Goku from "./Components/Goku";

class App extends Component {

    state = {
        vegeta: 100,
        goku:100
    }

    // reduceLife= (paramName, paramPower) => {
    //     console.log(paramName)
    //     if(paramName === "Vegeta") {
    //         this.setState({
    //             goku: this.state.goku - paramPower
    //         })
    //     }
    //     else {
    //         this.setState({
    //             vegeta: this.state.vegeta - paramPower
    //         })
    //     }
    // }

    reduceLife = (paraName, paraPower) => {
        const selectCharacter = paraName === 'Goku' ? 'vegeta' : 'goku';

        this.setState(prevState =>({
            [selectCharacter]: prevState[selectCharacter] - paraPower
        }))
    }
    render() {
        return (
            <div className="container text-center ">
                <h1>Goku vs Vegeta</h1>
                <hr/>
                <div className="row">
                    <Vegeta name="Vegeta" reduct={this.reduceLife} life={this.state.vegeta}/>
                    <Goku name="Goku" reduct={this.reduceLife} life={this.state.goku}/>
                </div>
            </div>
        );
    }
}

export default App;
