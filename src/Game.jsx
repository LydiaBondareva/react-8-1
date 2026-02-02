import GameLayout from './GameLayout';
import store from '../store';

export default function Game() {
	function resetGame() {
		store.dispatch({ type: 'RESET_GAME' });
	}

	return <GameLayout resetGame={resetGame} />;
}
