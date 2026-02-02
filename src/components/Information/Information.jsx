import InformationLayout from './InformationLayout';
import store from '../../../store';
import { useEffect, useState } from 'react';

export default function Information() {
	const [, setUpdate] = useState(0);

	useEffect(() => {
		const unsubscribe = store.subscribe(() => {
			setUpdate((n) => n + 1);
		});
		return () => unsubscribe();
	}, []);

	const { isDraw, currentPlayer, isGameEnded } = store.getState();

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
