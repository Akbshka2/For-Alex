import { useTranslate } from '../../context/LangContext';
import LangButton from '../../components/langButton/LangButton';
import style from './Main.module.scss'
import { Link, Outlet } from 'react-router';
import ListInput from '../../components/listInput/ListInput';
import { useLists } from '../../redux/slice/ListSlice';


const Main = () => {
  const { lang, t, switchLangChange } = useTranslate();
  const lists = useLists()
  return (
    <div>
      <ListInput />
      {lists.map(list => (
        <div key={list.id} ><Link to={`lists/${list.id}`}>{list.title}</Link></div>
      ))}
      <div className={style.wrapper}>
        <div className={style.wrapperButton}>
          <LangButton onClick={switchLangChange}>
            {lang === 'ru' ? 'en' : 'ru'}
          </LangButton>
        </div>
        
        <Outlet/>
      </div>
    </div>
  );
};

export default Main;
