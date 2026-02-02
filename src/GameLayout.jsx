import Information from './components/Information/Information';
import Field from './components/Field/Field';
import styles from './game.module.css';
import PropTypes from 'prop-types';

function GameLayout({ resetGame }) {
	return (
		<div className={styles.container}>
			<Information />
			<Field />
			<button className={styles.reset} onClick={resetGame}>
				Начать заново
			</button>
		</div>
	);
}

export default GameLayout;

GameLayout.propTypes = {
	resetGame: PropTypes.func,
};
