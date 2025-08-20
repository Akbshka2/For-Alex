
import Todo from '../todo/Todo';
import style from './div.module.scss';
import { useDispatch } from 'react-redux';
import { removeTodo, toggleChecked } from '../../redux/slice/TodoSlice';
import { useTodos } from '../../redux/slice/TodoSlice';
import { useParams } from 'react-router';

export default function TodoList() {
  const todos = useTodos();
  const dispatch = useDispatch();
  const { userId } = useParams();
  const listId = Number(userId)

  return (
    <>
      <div className={style.div}>
        {todos.filter(todo => todo.listId === listId).map((el) => (
          <Todo
            key={el.id}
            id={el.id}
            title={el.title}
            check={el.check}
            listId={el.listId}
            onRemove={() => dispatch(removeTodo(el.id))}
            onToggle={() => dispatch(toggleChecked(el.id))}
          />
        ))}
      </div>
    </>
  );
}
