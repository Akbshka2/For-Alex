import { useDispatch } from 'react-redux';
import { addList } from '../../redux/slice/ListSlice';
import Button from '../../ui/button/Button';
import { useState } from 'react';


const ListInput = () => {
  const [inputText, setInputText] = useState('');

  const dispatch = useDispatch();

  function handleChangeInput(event) {
    setInputText(event.target.value);
  }

  function handleAddList() {
    if (inputText) {
      dispatch(addList(inputText));
      setInputText('');
    }
  }

  return (
    <div>
      <input
        type="text"
        value={inputText}
        onChange={handleChangeInput}
        
      />

      <Button onClick={handleAddList}>Add</Button>
    </div>
  );
};

export default ListInput;
