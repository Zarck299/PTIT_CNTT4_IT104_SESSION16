import {Component}from 'react'
type State = {
    SubjectList: string[];
}
export class SubjectList extends Component<{}, State> {
    constructor(props: {}) {
        super(props);
        this.state = {
            SubjectList: ['Toán', 'Lý', 'Hóa', 'Văn', 'Sử']
        };
    }
    render() {
        return (
        <div>
            <h2>Danh sách môn học:</h2>
            <ul>
                {this.state.SubjectList.map((subject, index) => (
                    <li key={index}>{subject}</li>
                ))}
            </ul>
        </div>
    )
    }
}
export default SubjectList;