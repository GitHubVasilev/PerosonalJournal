import styles from './Logo';

function Logo({src}) {

	return (
		<>
			<img src={src} alt='logo' className={styles.logo}/>
		</>
	);
}

export default Logo;