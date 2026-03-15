import JournalItem from '../JournalItem/JournalItem.jsx';
import CardButton from '../CardButton/CardButton.jsx';
import './JournalList.css';
import { useContext, useMemo } from 'react';
import { UserContext } from '../../context/user.context.jsx';

function JournalList({ items, setSelectedItem }) {
	const {userId} = useContext(UserContext);

	const sortItem = (a, b) => 
	{
		return a.data > b.data ? 1 : -1;
	};
	
	const filtredItems = useMemo(() =>
	{ 
		return items
			.filter(el => el.userId === userId)
			.sort(sortItem);
	}, [items, userId]);

	if (items.length === 0)
	{
		return <p>Нет записей</p>;
	}

	
	return (
		<div className='journal-list'>
			{
				filtredItems
					.map(p => (
						<CardButton key={p.id} onClick ={
							()=> setSelectedItem(p)
						}>
							<JournalItem title={p.title} date={p.date} text={p.text}/>
						</CardButton>
					))
			}
		</div>
	);
}

export default JournalList;