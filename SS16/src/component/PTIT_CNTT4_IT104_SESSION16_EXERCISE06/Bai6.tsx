import {Component} from 'react'
type State = {
    isDarkMode: boolean
}
export default class ThemeSwitcher extends Component<any, State> {
 constructor(props: any){
    super(props)
    this.state = {
        isDarkMode: false
    }
 }  
 handleChangeMode = () => {
    this.setState((prevState) => ({
        isDarkMode: !prevState.isDarkMode
    }))
 }
  render() {
    return (
      <div
        style={{
          backgroundColor: this.state.isDarkMode ? "black" : "white",
          color: this.state.isDarkMode ? "white" : "black",
          padding: "20px",
          textAlign: "center",
        }}
      >
        <h2>{this.state.isDarkMode ? "Dark Mode" : "Light Mode"}</h2>
        <button onClick={this.handleChangeMode}>Đổi chế độ</button>
      </div>
    );
  }
}
