import style from './input.module.scss';
import Button from '../../ui/button/Button';
import { useState } from 'react';

import { addTodo } from '../../redux/slice/TodoSlice';
import { useDispatch } from 'react-redux';
import { useParams } from 'react-router';

export default function TodoInput({ placeholder, buttonText }) {
  const [inputText, setInputText] = useState('');
  const {listId} = useParams()
  const dispatch = useDispatch();
  

  function handleChangeInput(event) {
    setInputText(event.target.value);
  }

  function handleAddTodo() {
    if (inputText) {
      dispatch(addTodo({title: inputText, listId}));
      setInputText('');
    }
  }

  return (
    <>
      <div className={style.input__wrapper}>
        <input
          className={style.input}
          type="text"
          value={inputText}
          onChange={handleChangeInput}
          placeholder={placeholder}
        />

        <Button onClick={handleAddTodo}>{buttonText}</Button>
      </div>
    </>
  );
}
