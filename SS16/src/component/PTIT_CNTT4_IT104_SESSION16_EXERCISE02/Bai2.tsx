import {Component} from 'react'
type State = {
    isLoggedIn: boolean;
}
export default class LoginControl extends Component<{}, State> {
    constructor(props: {}){
        super(props);
        this.state = {
            isLoggedIn: false,
        }
    }
    handleLoginClick = () => {
        this.setState({isLoggedIn: true});
    }
    handleLogoutClick = () => {
        this.setState({isLoggedIn: false});
    }        
    render() {
        return (
            <div>
                {this.state.isLoggedIn ? <h2>Welcome back!</h2> : <h2>Please log in.</h2>}
                {this.state.isLoggedIn ? 
                    <button onClick={this.handleLogoutClick}>Logout</button> : 
                    <button onClick={this.handleLoginClick}>Login</button>}
            </div>
        )
    }
}
