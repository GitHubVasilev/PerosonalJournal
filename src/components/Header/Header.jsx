import { useState } from 'react';
import SelectUser from '../SelectUser/SelectUser';
import Button from '../Buttons/Button';
import Logo from '../Logo/Logo';

const listLogo = ['/logo.svg', '/vite.svg'];

function Header() {
	const [indexLogo, setIndexLogo] = useState(0);

	const onClick = () => { setIndexLogo(state => state == 1? 0: 1);};
	
	return (
		<>
			<Logo src={listLogo[indexLogo]}></Logo>
			<SelectUser/>
			<Button text='' onClick={onClick}>Изменить логотип</Button>
		</>
	);
}

export default Header;