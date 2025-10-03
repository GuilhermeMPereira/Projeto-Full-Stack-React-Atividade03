import '../../../src/App.css';

export default function Button(props) {
    const {title} = props;
    return (
        <button>{title}</button>
    )
}