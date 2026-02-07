import FieldLayout from './FieldLayout';
import { win } from '../../constants';
import { selectCurrentPlayer, selectIsGameEnded, selectField } from '../../selectors';
import { useDispatch, useSelector } from 'react-redux';
import { setCurrentPlayer, setField, setIsDraw, setIsGameEnded } from '../../../actions';

export default function Field() {
	const currentPlayer = useSelector(selectCurrentPlayer);
	const isGameEnded = useSelector(selectIsGameEnded);
	const field = useSelector(selectField);
	const dispatch = useDispatch();

	function onClick(index) {
		if (field[index] !== '' || isGameEnded) {
			return;
		}

		let newField = [...field];
		newField[index] = currentPlayer;
		dispatch(setField(newField));

		const winner = win.some((combination) => {
			const [a, b, c] = combination;
			return newField[a] && newField[a] === newField[b] && newField[a] === newField[c];
		});

		if (winner) {
			dispatch(setIsGameEnded(true));
		} else if (!winner && newField.every((cell) => cell !== '')) {
			dispatch(setIsDraw(true));
		} else if (!winner && !newField.every((cell) => cell !== '')) {
			dispatch(setCurrentPlayer(currentPlayer === 'X' ? '0' : 'X'));
		}
	}

	return (
		<>
			<FieldLayout onClick={onClick} />
		</>
	);
}
