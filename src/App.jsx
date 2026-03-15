import { useState } from 'react';
import './App.css';
import Header from './components/Header/Header.jsx';
import JournalAddButton from './components/JournalAddButton/JournalAddButton.jsx';
import JournalForm from './components/JournalForm/JournalForm.jsx';
import JournalList from './components/JournalList/JournalList.jsx';
import Body from './layouts/Body/Body.jsx';
import LeftPanel from './layouts/LeftPanel/LeftPanel.jsx';
import { UserContextProvider } from './context/user.context.jsx';

function App() {
	const [data, setData] = useState([]);
	const [selectedItem, setSelectedItem] = useState(null);
	
	return (
		<UserContextProvider>
			<div className='app'>
				<LeftPanel>
					<Header/>
					<JournalAddButton clearForm={() => setSelectedItem(null)}></JournalAddButton>
					<JournalList items={data} setSelectedItem={setSelectedItem}></JournalList>
				</LeftPanel>
				<Body>
					<JournalForm setData={setData} selectedItem={selectedItem} setSelectedData={setSelectedItem}></JournalForm>
				</Body>
			</div>
		</UserContextProvider>
	
	);
}

export default App;
