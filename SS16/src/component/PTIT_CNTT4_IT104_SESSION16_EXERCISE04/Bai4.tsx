import {Component} from 'react'
type State = {
    count: number;
}
export default class ClickCounter extends Component<{}, State> {
  constructor(props: {}){
    super(props);
    this.state = {
        count: 0,
    }
  }
  handleClick = () => {
    this.setState((prevState) => ({
      count: prevState.count + 1,
    }));
  };
  render(){
    return (
    <div style={{textAlign: 'center', marginTop: '20px'}}>
        <button onClick={this.handleClick}>Click me</button>
        <p>Button clicked {this.state.count} times</p>
    </div>
    )
  } 
}
