
import styleLangButton from './LangButton.module.scss';

const LangButton = ({ children, onClick, btnActiveLang }) => {
  let classess = styleLangButton.langButton;
  if (btnActiveLang) {
    classess += ` ${styleLangButton.active}`;
  }

  return (
    <div>
      <button onClick={onClick} className={classess}>
        {children}
      </button>
    </div>
  );
};

export default LangButton;
