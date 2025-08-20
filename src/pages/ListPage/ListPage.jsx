import { useParams } from 'react-router';
import TodoInput from '../../components/todoInput/TodoInput';
import TitleTodoList from '../../ui/Title/TitleTodoList';
import TodoList from '../../components/todoList/TodoList';
import { useTranslate } from '../../context/LangContext';

const ListPage = () => {
  const { listId } = useParams();
  const {t} = useTranslate()
  return (
    <div>
      <h1>ID списка: {listId}</h1>
      <TodoInput placeholder={t.input} buttonText={t.button} />
      <TitleTodoList title={t.title} />
      <TodoList />
    </div>
  );
};

export default ListPage;
