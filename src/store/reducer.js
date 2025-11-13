import {INCREMENT, DECREMENT} from './actions';
export const initialState = {
    counter: 0,
};

export function counterReducer(state = initialState, action) {
    let newStore;
    switch (action.type) {
        case INCREMENT:
            newStore = {
                ...state,
                counter: state.counter + 1
            };
            return newStore;

        case DECREMENT:
            newStore = {
                ...state,
                counter: state.counter - 1
            };
            return newStore;
    }
    return state;
}