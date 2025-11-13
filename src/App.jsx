import './App.css'
import {INCREMENT, DECREMENT} from "./store/actions.js";
import {useDispatch, useSelector} from "react-redux";

function App() {
    const counter = useSelector(state => state.counter);
    const dispatch = useDispatch();

    const handleOnIncrement = () => {
        dispatch({type: INCREMENT});
    }

    const handleOnDecrement = () => {
        dispatch({type: DECREMENT});
    }

    return (
        <div className="counterContainer">
            <button type="button" onClick={handleOnDecrement}>-</button>
            <div>{counter.counter}</div>
            <button type="button" onClick={handleOnIncrement}>+</button>
        </div>
    )
}

export default App
