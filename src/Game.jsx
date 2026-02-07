import GameLayout from './GameLayout';
import { useDispatch } from 'react-redux';
import { RESET_GAME } from '../actions';

export default function Game() {
	const dispatch = useDispatch();

	function resetGame() {
		dispatch(RESET_GAME);
	}

	return <GameLayout resetGame={resetGame} />;
}
