import './JournalItem.css';

function JournalItem({title, date, text}) {
	const dateFormat =  new Intl.DateTimeFormat('ru-RU', {
		year: 'numeric',
		month: '2-digit',
		day: '2-digit'
	}).format(date);
	return (
		<>
			<h2 className="journal-item__header">{title}</h2>
			<h2 className="journal-item__body">
				<div className="journal-item__date">{dateFormat}</div>
				<div className="journal-item__text">{text}</div>    
			</h2>
		</>
	);
}

export default JournalItem;