import InformationLayout from './InformationLayout';
import { selectCurrentPlayer, selectIsGameEnded, selectIsDraw } from '../../selectors';
import { useSelector } from 'react-redux';

export default function Information() {
	const currentPlayer = useSelector(selectCurrentPlayer);
	const isGameEnded = useSelector(selectIsGameEnded);
	const isDraw = useSelector(selectIsDraw);

	let currentStatus;
	if (isDraw) {
		currentStatus = 'Ничья!';
	} else if (!isDraw && isGameEnded) {
		currentStatus = `Победа: ${currentPlayer}`;
	} else {
		currentStatus = `Ходит: ${currentPlayer}`;
	}

	return <InformationLayout currentStatus={currentStatus} />;
}
