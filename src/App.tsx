import React from 'react';
// import { wordsData, wordsDataLength } from './constans/words';
import { newWordsData, newWordsDataLength } from './constans/newWords';
import ModalScore from './components/ModalScore/ModalScore';
import ModalWrongWords from './components/ModalWrongWords/ModalWrongWords';
import { languages } from './constans/languages';
import Button from './components/Button/Button';
import SelectLangList from './components/SelectLanguage/SelectLangList';
import { getTranslate } from './utils/getTranslate';
import { getNumber } from './utils/getNumber';
import { ScoreType } from './components/ModalScore/ModalScore.types';
import { Word } from './constans/word.types';
import './App.css';

function App() {
  const [allWords, setAllWords] = React.useState<string[][]>([...newWordsData]);
  // const [allWords, setAllWords] = React.useState<string[][]>([...wordsData]);

  const allWordsLength = allWords.length;

  const [translate, setTranslate] = React.useState<string>('');
  const [languageTranslate, setLanguageTranslate] = React.useState<string>(
    localStorage.getItem('lang') ?? '',
  );
  const [inputValue, setInputValue] = React.useState<string>('');
  const [isOpenLangs, setIsOpenLangs] = React.useState<boolean>(false);

  const [word, setWord] = React.useState<string[]>([]);
  const [correct, setCorrect] = React.useState<string>('');
  const [score, setScore] = React.useState<ScoreType>({
    correct: 0,
    noCorrect: 0,
  });
  const [meaning, setMeaning] = React.useState<boolean>(false);
  const [finish, setFinish] = React.useState<boolean>(false);
  const [isDisabled, setIsDisabled] = React.useState<boolean>(false);
  const [count, setCount] = React.useState<number>(0);
  const [noCorrectWord, setNoCorrectWord] = React.useState<string[][]>([]);
  const [modalWrongWords, setModalWrongWords] = React.useState<boolean>(false);

  const showMeaning = meaning ? word[1] : word[0];

  const language = languageTranslate ? JSON.parse(languageTranslate) : '';

  const getWord = () => {
    setTranslate('');
    setMeaning(false);

    if (!allWords.length) {
      return;
    }

    const wordInd = getNumber(allWords.length);

    setWord(allWords[wordInd]);
    setAllWords((prev) =>
      prev.filter((arr) => arr[0] !== allWords[wordInd][0]),
    );
  };

  React.useEffect(() => {
    // setTranslate('');
    // setMeaning(false);

    // const wordInd = getNumber(newWordsData.length);

    // setWord(newWordsData[wordInd]);
    // setAllWords((prev) =>
    //   prev.filter((arr) => arr[0] !== newWordsData[wordInd][0]),
    // );

    getWord();
  }, []);

  const getResult = (category: string) => {
    if (word[2] === 'infinitive' && category === Word.INFINITIVE) {
      setCorrect('Correct');
      setScore({ ...score, correct: score.correct + 1 });
    } else if (word[2] === 'gerund' && category === Word.GERUND) {
      setCorrect('Correct');
      setScore({ ...score, correct: score.correct + 1 });
    } else if (word[2] === 'both' && category === Word.BOTH) {
      setCorrect('Correct');
      setScore({ ...score, correct: score.correct + 1 });
    } else {
      setCorrect('False');
      setScore({ ...score, noCorrect: score.noCorrect + 1 });
      setNoCorrectWord([...noCorrectWord, word]);
    }

    setIsDisabled(true);
    setCount((prev) => prev + 1);

    setTimeout(() => {
      if (count === newWordsDataLength - 1) {
        setFinish(true);
      }
      getWord();
      setCorrect('');
      setIsDisabled(false);
    }, 1000);
  };

  const tryAgain = () => {
    setScore({ correct: 0, noCorrect: 0 });
    setFinish(false);
    setCount(0);
    setAllWords([...newWordsData]);
    setNoCorrectWord([]);
  };

  const getMeaning = () => {
    setMeaning((prev) => !prev);
    setTranslate('');
  };

  const showCorectWord = () => {
    if (translate) {
      return translate;
    }
    if (meaning) {
      return word[1];
    } else {
      return word[0];
    }
  };

  const chooseLanguage = (e: React.MouseEvent<HTMLLIElement>) => {
    const target = e.target as HTMLElement;
    localStorage.setItem('lang', target.dataset.value ?? '');
    setLanguageTranslate(localStorage.getItem('lang') ?? '');
    toggleOpenLangs();
  };

  const findLanguage = (e: React.ChangeEvent<HTMLInputElement>) => {
    setInputValue(e.target.value.trim());
  };

  const toggleOpenLangs = () => {
    setIsOpenLangs((prev) => !prev);
    setInputValue('');
  };

  return (
    <>
      <div
        className={
          correct === 'Correct'
            ? 'App correct'
            : correct === 'False'
              ? 'App noCorrect'
              : 'App'
        }
      >
        <div className='container'>
          <h1 className='title'>What do you need to use with the word?</h1>
          <h1 className={meaning ? 'meaning' : 'word'}>{showCorectWord()}</h1>
          <div className='btnsWrap'>
            <div className='btnChoose'>
              <Button
                disabled={isDisabled}
                onClick={() => getResult(Word.GERUND)}
              >
                {Word.GERUND}
              </Button>
              <Button
                disabled={isDisabled}
                onClick={() => getResult(Word.INFINITIVE)}
              >
                {Word.INFINITIVE}
              </Button>
              <Button
                disabled={isDisabled}
                onClick={() => getResult(Word.BOTH)}
              >
                {Word.BOTH}
              </Button>
            </div>
            <Button
              className='btnTranslate'
              disabled={isDisabled}
              onClick={getMeaning}
            >
              {!meaning ? 'Meaning' : 'Word'}
            </Button>
            <Button
              className='btnTranslate'
              disabled={isDisabled}
              onClick={() =>
                getTranslate(
                  showMeaning,
                  language.language,
                  translate,
                  setTranslate,
                  setIsDisabled,
                )
              }
            >
              Translate
            </Button>
            <button
              className='selectLanguage'
              onClick={toggleOpenLangs}
              disabled={isDisabled}
            >
              Translate into:{' '}
              <span>{language ? language.name : 'English'}</span>
            </button>

            {isOpenLangs && (
              <SelectLangList
                inputValue={inputValue}
                list={languages}
                onChange={findLanguage}
                onClick={chooseLanguage}
              />
            )}
          </div>

          {!isOpenLangs && (
            <>
              <div className='wrapScore'>
                <p className='score'>correct: {score.correct}</p>
                <p className='score'>no correct: {score.noCorrect} </p>
              </div>
              <p className='score'>
                word number: {count} / {newWordsDataLength}
              </p>
            </>
          )}
        </div>
      </div>
      {finish && (
        <ModalScore
          score={score}
          numberWords={newWordsDataLength}
          tryAgain={tryAgain}
          setModalWrongWords={setModalWrongWords}
          setFinish={setFinish}
        />
      )}
      {modalWrongWords && (
        <ModalWrongWords
          tryAgain={tryAgain}
          setModalWrongWords={setModalWrongWords}
          noCorrectWord={noCorrectWord}
        />
      )}
    </>
  );
}

export default App;
