export const RESET_GAME = {
	type: 'RESET_GAME',
};

export const setCurrentPlayer = (newPlayer) => ({
	type: 'SET_CURRENT_PLAYER',
	payload: newPlayer,
});

export const setField = (newField) => ({
	type: 'SET_FIELD',
	payload: newField,
});

export const setIsDraw = (newIsDraw) => ({
	type: 'SET_IS_DRAW',
	payload: newIsDraw,
});

export const setIsGameEnded = (newGameEnd) => ({
	type: 'SET_IS_GAME_ENDED',
	payload: newGameEnd,
});
