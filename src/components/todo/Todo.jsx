import Button from '../../ui/button/Button';
import styleTodo from './Todo.module.scss';

export default function Todo({ id, title, check, onRemove, onToggle}) {
  
  return (
    <div className={styleTodo.flex}>
      <div className={styleTodo.string}>
        <input
          type="checkbox"
          checked={check}
          
          className={styleTodo.margin}
          readOnly
          onChange={onToggle}
        />
        {title}
      </div>
      <Button onClick={onRemove}>Удалить</Button>
    </div>
  );
}
