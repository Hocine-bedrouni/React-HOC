import React, {Component} from "react";
// import vegeta from "./Vegeta";

const countHits = (WrappedComponent, power) => {
    class CountHits extends Component {
        state = {
            hits: 0,
        }

        addOne = () => {
            this.setState((prevState, prevprops) => {
                // console.log(`prevstate : ${prevState.hits}`);
                return {
                    hits: prevState.hits + 1,
                    life: prevprops.vegeta - 10

                }
            })
        }

        componentDidUpdate(prevProps, prevState) {
            if (this.state !== prevState) {
                const compName = WrappedComponent.name;
                this.props.reduct(compName, power);
            }
        }


        render() {
            return <WrappedComponent addOneHit={this.addOne} hocState={this.state} {...this.props}/>
        }
    }

    return CountHits;
}


export default countHits;
