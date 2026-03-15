export const INITIAL_STATE = {
	isValid : {
		text: true,
		title: true, 
		date: true
	},
	values: {
		text: '',
		title : '',
		date: '',
		userId: ''
	},
	isFormReadyToSubmite : false
};

export function formReducer(state, action) {
	switch(action.type) {
	case 'DELETE_ITEM':

		return 1;
	case 'SET_VALUE':
		return {...state, values : {...state.values, ...action.payload}};
	case 'CLEAR':
		return { values: INITIAL_STATE.values, isValid: INITIAL_STATE.isValid, isFormReadyToSubmite: INITIAL_STATE.isFormReadyToSubmite };
	case 'RESET_VALIDITY':
		return {...state, isValid : INITIAL_STATE.isValid };
	case 'SUBMIT': {
		const titleValid = state.values.title.trim().length !== 0;
		const textValid = state.values.text.trim().length !== 0;
		const dateValid = true;
		return {
			...state,
			isValid: {
				title: titleValid,
				text: textValid,
				date: dateValid
			},
			isFormReadyToSubmite: titleValid && textValid && dateValid
		};
	    }
	}
}