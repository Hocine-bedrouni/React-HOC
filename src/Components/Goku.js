import React, {Component} from 'react';
import goku from "../assets/Goku.png";
import CountHits from "./countHits";

class Goku extends Component {


    // state = {
    //     hits: 0
    // }
    // addOne = () => {
    //     this.setState((prevState, nextState) => {
    //         // console.log(`prevstate : ${prevState.hits}`);
    //         return {
    //             hits : prevState.hits +1,
    //         }
    //     })
    // }
    render() {
        const {name, addOneHit, hocState, life } = this.props;

        const lifeValue = life > 0 ? <td>{life} %</td> : <td><span className="badge text-bg-danger">Dead</span></td>;
        const affButton = life > 0 ? <button className="btn btn-success m-3" onClick={addOneHit}>{name} Frappe</button> : <button className="btn btn-danger disabled m-3" >{name} Frappe</button>;


        return (<div className="col ">
            <img src={goku} height="600px" alt="vegeta"/><br/>
            {affButton}
            <hr/>
            <table className="table table-striped">
                <thead>
                <tr>
                    <th scope="col">Coups</th>
                    <th scope="col">Vie</th>
                </tr>
                </thead>
                <tbody>
                <tr>
                    <td>{hocState.hits}</td>
                    {lifeValue}
                </tr>
                </tbody>
            </table>

        </div>);
    }
}

export default CountHits(Goku, 20);