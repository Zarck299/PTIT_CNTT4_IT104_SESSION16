import React, {Component} from 'react'
type User = {
    name: string;
    email: string;
    age: number;
}
type InitialState = {
    user: User;
}
export default class EmailLogin extends Component<{}, InitialState> {
    constructor(props: {}){
        super(props);
        this.state = {
            user:{
                    name: 'Noah Nemo',
                    email: 'noah@gmail.com',
                    age: 20,
                 }
        };
    }
     handleSubmit=(e:React.FormEvent<HTMLFormElement>)=>{
     e.preventDefault();
     console.log(` thông tin người dùng nhập: Name : ${this.state.user.name}_ Email: ${this.state.user.email}_Age: ${this.state.user.age}`);
     if(!this.state.user.email.includes('@')){
        alert('Email không hợp lệ, vui lòng nhập lại!');
        return;
     }
     if(this.state.user.age < 0){
        alert('Tuổi không hợp lệ, vui lòng nhập lại!');
        return;
     }
    }
    handleChangeName = (e: React.ChangeEvent<HTMLInputElement>) => {
        this.setState({
            user: {
                ...this.state.user,
                name: e.target.value,
            }
        });
    }
    handleChangeEmail = (e: React.ChangeEvent<HTMLInputElement>) => {
        this.setState({
            user: {
                ...this.state.user,
                email: e.target.value,
            }
        });
    }
    handleChangeAge = (e: React.ChangeEvent<HTMLInputElement>) => {
        const age = parseInt(e.target.value, 10);
        if (!isNaN(age) && age >= 0) {
            this.setState({
                user: {
                    ...this.state.user,
                    age: age,
                }
            });
        }
    }    
    render() {
        return (
        <div>
            <form action="" onSubmit={this.handleSubmit}>
                <div>
                    <label htmlFor="name">Name: </label>
                    <input type="text" id="name" value={this.state.user.name} onChange={this.handleChangeName}/>
                </div>
                <div>
                    <label htmlFor="email">Email: </label>
                    <input type="email" id="email" value={this.state.user.email} onChange={this.handleChangeEmail}/>
                </div>
                <div>
                    <label htmlFor="age">Age: </label>
                    <input type="number" id="age" value={this.state.user.age} onChange={this.handleChangeAge}/>
                </div>
                <button type="submit">Submit</button>
            </form>
        </div>  
        )
      } 
}