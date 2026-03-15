import { forwardRef } from 'react';
import styles from './Input.module.css';
import cn from 'classnames';

const Input = forwardRef(function Input({ className, isValid, appearence = 'text', ...props }, ref) {

	return (
		<input ref={ref} {...props} className={cn(className, styles.input, {
			[styles.invalid] : isValid.title,
			[styles['input-title']]: appearence === 'title'
		})}/>
	);
});

export default Input;