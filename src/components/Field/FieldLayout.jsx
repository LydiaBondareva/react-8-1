import PropTypes from 'prop-types';
import styles from './field.module.css';
import store from '../../../store';
import { useEffect, useState } from 'react';

export default function FieldLayout({ onClick }) {
	const [, setUpdate] = useState(0);

	useEffect(() => {
		const unsubscribe = store.subscribe(() => {
			setUpdate((n) => n + 1);
		});
		return () => unsubscribe();
	}, []);

	const { field } = store.getState();

	const cells = field.map((cell, index) => (
		<button key={index} className={styles.cell} onClick={() => onClick(index)}>
			{cell}
		</button>
	));

	return <div className={styles.field}>{cells}</div>;
}

FieldLayout.propTypes = {
	onClick: PropTypes.func,
};
