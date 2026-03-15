import styles from './JournalForm.module.css';
import Button from '../Buttons/Button';
import Input from '../Input/Input';
import { useContext, useEffect, useReducer, useRef } from 'react';
import cn from 'classnames';
import { INITIAL_STATE, formReducer } from './JournalForm.state';
import {UserContext} from '../../context/user.context.jsx';

let i = 0;
function JournalForm({ setData, selectedItem, setSelectedData }) {
	const [formState, dispatchForm] = useReducer(formReducer, INITIAL_STATE);
	const { isValid, values, isFormReadyToSubmite } = formState;
	const titleRef = useRef();
	const dateRef = useRef();
	const textRef = useRef();
	const { userId } = useContext(UserContext);

	const focusError = (isValid) => {
		switch(true){
		case !isValid.title:
			titleRef.current.focus();
			break;
		case !isValid.date:
			dateRef.current.focus();
			break;
		case !isValid.text:
			textRef.current.focus();
			break;
		}
	};

	useEffect(() => {
		let timerId;
		if (!isValid.date || !isValid.text || !isValid.title){
			focusError(isValid);
			timerId = setTimeout(() => dispatchForm({type: 'RESET_VALIDITY'}), 2000);
		}
		return () => clearTimeout(timerId);
	}, [isValid]);

	useEffect(() => 
	{
		dispatchForm({type: 'SET_VALUE', payload: { userId: userId }});
	}, [userId]);

	useEffect(() => {
		if (!selectedItem) {
			dispatchForm({ type: 'CLEAR' });
			dispatchForm({ type: 'SET_VALUE', payload: { userId }});
		}
		dispatchForm({ type: 'SET_VALUE', payload: { ...selectedItem }});
	}, [selectedItem]);

	useEffect(() => {
		if (isFormReadyToSubmite){
			if(selectedItem){
				selectedItem.data = values.date;
				selectedItem.title = values.title;
				selectedItem.text = values.text;
				setData(t => [...t]);
				setSelectedData(null);
			}else{
				setData(t => {
					return [...t, {
						data: values.date,
						text: values.text,
						title: values.title,
						userId: userId,
						id: i++ + 1
					}];
				});
			}
			dispatchForm({type: 'CLEAR'});
		}
	}, [isFormReadyToSubmite, values, setData, userId, selectedItem]);

	const addJournalItem = (e) => {
		e.preventDefault();
		dispatchForm({type: 'SUBMIT'});
	};

	const onChenges = (e) => {
		dispatchForm({type: 'SET_VALUE', payload: { [e.target.name]: e.target.value }});
	};

	const onDeleteJournalItem = () => {
		setData(t => t.filter(innerItem => innerItem.id != selectedItem.id));
		dispatchForm({type: 'CLEAR'});
		dispatchForm({ type: 'SET_VALUE', payload: { userId }});
	};

	return (
		<form className={ styles['journal-form'] } onSubmit={addJournalItem}>
			<div className={styles['form-row']}>
				<Input appearence="title" type='text' ref={titleRef} name='title' isValid={isValid.title} onChange={onChenges} value={values.title}/>
				{selectedItem?.id && <button type="button" className={styles['delete']} onClick={onDeleteJournalItem}>
					<img src="/archive.svg" alt="Кнопка удалить" />
				</button>}
			</div>
			<div className={styles['form-row']}>
				<label htmlFor="date" className={styles['form-label']}>
					<img src='/calendar.svg' alt='Иконка календаря'/>
					<span>Дата</span>
				</label>
				<Input type='date' ref={dateRef} id='date' name='date' isValid={isValid.date} value={values.date ? new Date(values.date).toISOString().slice(0, 10) : ''}  onChange={onChenges}/>
			</div>
			<textarea name='text' cols='30' ref={textRef} rows='10' value={values.text}  onChange={onChenges} className={cn(styles.input, {[styles.invalid] : !isValid.text})}/>
			<Button>Сохранить</Button>
		</form>
	);
}

export default JournalForm;