import { CELLS, PLAYERS } from './src/constants';

const initialState = {
	currentPlayer: PLAYERS.CROSS,
	isGameEnded: false,
	isDraw: false,
	field: CELLS,
};

function gameReducer(state = initialState, action) {
	const { type, payload } = action;

	switch (type) {
		case 'SET_CURRENT_PLAYER':
			return {
				...state,
				currentPlayer: payload,
			};
		case 'SET_FIELD':
			return {
				...state,
				field: payload,
			};
		case 'SET_IS_DRAW':
			return {
				...state,
				isDraw: payload,
			};
		case 'SET_IS_GAME_ENDED':
			return {
				...state,
				isGameEnded: payload,
			};
		case 'RESET_GAME':
			return initialState;
		default:
			return state;
	}
}

export default gameReducer;
