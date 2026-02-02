import FieldLayout from './FieldLayout';
import { win } from '../../constants';
import store from '../../../store';
import { useEffect, useState } from 'react';

export default function Field() {
	const [, setUpdate] = useState(0);

	useEffect(() => {
		const unsubscribe = store.subscribe(() => {
			setUpdate((n) => n + 1);
		});
		return () => unsubscribe();
	}, []);

	const { currentPlayer, isGameEnded, field } = store.getState();

	function onClick(index) {
		if (field[index] !== '' || isGameEnded) {
			return;
		}

		let newField = [...field];
		newField[index] = currentPlayer;
		store.dispatch({ type: 'SET_FIELD', payload: newField });

		const winner = win.some((combination) => {
			const [a, b, c] = combination;
			return newField[a] && newField[a] === newField[b] && newField[a] === newField[c];
		});

		if (winner) {
			store.dispatch({ type: 'SET_IS_GAME_ENDED', payload: true });
		} else if (!winner && newField.every((cell) => cell !== '')) {
			store.dispatch({ type: 'SET_IS_DRAW', payload: true });
		} else if (!winner && !newField.every((cell) => cell !== '')) {
			store.dispatch({
				type: 'SET_CURRENT_PLAYER',
				payload: currentPlayer === 'X' ? '0' : 'X',
			});
		}
	}

	return (
		<>
			<FieldLayout onClick={onClick} />
		</>
	);
}
