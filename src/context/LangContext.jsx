
import { useContext, useState } from "react";
import { createContext } from 'react';

export const LangContext = createContext(null);

const translate = {
  ru: {
    title: 'Новые задачи',
    button: 'Добавить',
    input: 'Напишите задачу',
  },
  en: {
    title: 'New tasks',
    button: 'Add',
    input: 'Write a task',
  }
}

export default function LangProvider ({children}) {
      const [lang, setLang] = useState('ru');

      const switchLangChange = () => {
        setLang(lang === 'ru' ? 'en' : 'ru');
      }
    
      return (
        <LangContext.Provider
            value={{
                lang,
                t: translate[lang],
                switchLangChange,
             }}
        >
            {children}
        </LangContext.Provider>
      )
}

export const useTranslate = () => {
  return useContext(LangContext)
}