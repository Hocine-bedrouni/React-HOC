import React, {Component} from 'react';
import vegeta from '../assets/vegeta.png'
import CountHits from "./countHits";

class Vegeta extends Component {


    addHit = () => {
        console.log(`conteur : ${this.state.hits}`);
        this.setState({
            hits: this.state.hits + 1
        })
    }


    render() {
        const {name, addOneHit, hocState, life} = this.props;

        const lifeValue = life > 0 ? <td>{life} %</td> : <td><span className="badge text-bg-danger">Dead</span></td>

        const affButton = life > 0 ? <button className="btn btn-success m-3" onClick={addOneHit}>{name} Frappe</button> : <button className="btn btn-danger disabled m-3">  Frappe</button>;

        return (
            <div className="col ">
                <img src={vegeta} height="600px" alt="vegeta"/><br/>
                {/*<button className="btn btn-success m-3" onClick={this.addOne}>{name} Frappe</button>*/}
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
            </div>

        );
    }
}

export default CountHits(Vegeta, 10);