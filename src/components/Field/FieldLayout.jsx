import PropTypes from 'prop-types';
import styles from './field.module.css';
import { selectField } from '../../selectors';
import { useSelector } from 'react-redux';

export default function FieldLayout({ onClick }) {
	const field = useSelector(selectField);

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
